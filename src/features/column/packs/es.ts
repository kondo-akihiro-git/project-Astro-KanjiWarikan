import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('es');

/** Español. Los datos se limitan a lo que dicen las fuentes citadas; los ejemplos usan yenes (¥) y redondean hacia arriba a ¥100. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Artículos', crumbLabel: 'Ruta de navegación',
    tips: 'Conviene saber', faq: 'Preguntas frecuentes', src: 'Fuentes', more: 'Artículos relacionados', use: 'Abrir la calculadora', all: 'Todos los artículos', read: 'Leer el artículo',
    checked: (d) => `Comprobado el ${d}. Las cifras y las normas pueden cambiar. Para temas fiscales o legales, consulta también a un experto o a una fuente oficial. Los diagramas se hicieron para este sitio.`,
    idxTitle: 'Guías para organizadores de eventos', idxDesc: 'Guías para organizadores: reparto escalonado de la cuenta, multiplicadores para los jefes, cómo se paga en distintos países, el origen de «going Dutch» y más. Con fuentes.',
    idxLead: 'Las fuentes aparecen al final de cada artículo. Son ejemplos, no reglas: decidan juntos en el grupo. Los ejemplos usan yenes japoneses (¥) porque el sitio nació en Japón.',
    faqTitle: 'Preguntas frecuentes: dividir la cuenta y cobrar', faqDesc: 'Respuestas a preguntas habituales sobre dividir la cuenta, cobrar el dinero y redondear, además de cómo usar Kanji Warikan. Con fuentes en cada artículo.',
    faqLead: 'Preguntas habituales de quienes organizan al dividir la cuenta y cobrar. Los detalles están en cada artículo.', faqTool: 'Sobre esta herramienta', faqBy: 'Preguntas de cada artículo',
    related: 'Relacionados', footer: 'Artículos y preguntas frecuentes',
  },
  toolFaq: [
    { q: '¿Kanji Warikan es gratis?', a: 'Sí, es gratis.' },
    { q: '¿Qué puede calcular?', a: 'Calcula el reparto escalonado de la cuenta, en el que cada persona paga una cantidad distinta. Admite un descuento para el organizador y el redondeo hacia arriba a la unidad que elijas.' },
    { q: '¿Puedo usar el resultado tal cual?', a: 'Es solo un ejemplo de cómo repartir. Pónganse de acuerdo en el grupo sobre el descuento y sobre qué hacer con el dinero que sobre.' },
  ],
  links: [['keisha-warikan', 'Cómo repartir la cuenta de forma escalonada'], ['kanji-shukin-tips', 'Cinco consejos para cobrar mejor'], ['kaihi-takasugi', 'Cómo saber si la cuota es demasiado alta'], ['sekai-warikan', 'Cómo se paga en el mundo']],
  dict: {
    warnMore: 'Cómo saber si la cuota es demasiado alta',
    nav: { guide: 'Cómo se usa', calc: 'Cómo funciona' },
    guidePage: {
      title: 'Cómo se usa | Kanji Warikan', description: 'Guía paso a paso de la calculadora para organizadores, explicada sobre la pantalla real.',
      h1: 'Cómo se usa', lead: 'El recuadro rojo indica dónde se aplica cada paso. Toca cualquier zona o pulsa «Siguiente» para recorrerlos.',
      pins: ['Introduce el coste total. «Redondear a» fija la unidad a la que se redondean los importes.', 'Indica el total de personas (organizadores incluidos) y el número de organizadores con + y −.', 'Elige el excedente que quieren los organizadores: por organizador o para todos los organizadores juntos.', 'Elige un descuento para el organizador: 30 %, mitad, gratis o el porcentaje que quieras. Vuelve a tocar para quitarlo.', 'Pulsa «Calcular» para ver el resultado.', 'Verás lo que paga cada invitado y cada organizador, el total recaudado y el excedente. Los importes altos muestran un pequeño aviso.'],
      tryIt: 'Abrir la calculadora', done: '✓ Esos son todos los pasos', nav: ['Paso ', '◀ Atrás', 'Siguiente ▶'],
    },
    calcPage: {
      title: 'Cómo funciona | Kanji Warikan', description: 'Cómo decide Kanji Warikan lo que paga cada persona, explicado con diagramas y un ejemplo.',
      h1: 'Cómo funciona', lead: 'Buscamos el importe más pequeño por invitado con el que se reúne la cantidad necesaria.',
      stepsH: 'Cuatro pasos',
      steps: ['Fijar la cantidad necesaria\ncoste + excedente deseado', 'Subir el importe del invitado\nde una unidad de redondeo en una', 'Calcular el importe del organizador\nimporte del invitado × (1 − descuento)\nredondeado hacia abajo', 'Quedarse con el primer importe\nque reúne lo necesario'],
      legend: { cost: 'Coste', profit: 'Excedente', guest: 'Importe del invitado', org: 'Importe del organizador' },
      exH: 'Ejemplo', exIntro: `Coste ${n.E}, 10 personas (1 organizador), organizador gratis, excedente ${n.P}`,
      barCaption: 'Total recaudado = coste + excedente',
      exRows: [`Necesario: ${n.E} + ${n.P} = ${n.need}`, `9 invitados × ${n.prev} = ${n.prevSum} → no llega`, `9 invitados × ${n.g} = ${n.gSum} → ¡llega!`, `El organizador paga ${n.f(0)}. Excedente = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Conviene saber', notes: ['Nunca te faltará dinero para cubrir el gasto.', 'Como los importes se redondean a la unidad elegida, el excedente puede quedar un poco por encima de lo que pusiste.'],
    },
  },
  fig: {
    keisha: ['Gráfico de barras de 10 personas: 2 organizadores pagan ¥1.700 cada uno y las otras 8 pagan ¥3.400 cada una.', '¥30.000 para 10 personas, con 2 organizadores a mitad de precio (redondeado hacia arriba a ¥100).', 'Importe por persona (¥30.000 / 10 personas)', 'Org.', '2 organizadores = mitad / las otras 8 = igual'],
    shukin: ['Dividir ¥10.000 entre 3 personas: redondeando hacia abajo salen ¥3.333 (faltan ¥1); redondeando hacia arriba, ¥3.334 (sobran ¥2).', '¥10.000 ÷ 3 = ¥3.333,33… Decidan de antemano qué hacer con la fracción.', '¥10.000 ÷ 3 personas: la fracción', 'Hacia abajo', '¥3.333 × 3', '= ¥9.999 (falta ¥1)', '→ el organizador pone ¥1', 'Hacia arriba', '¥3.334 × 3', '= ¥10.002 (sobran ¥2)', '→ se guarda / a la próxima'],
    joshi: ['Encuesta sobre cómo se paga el coste de las cenas de empresa: a partes iguales 37 %, con cargo a la empresa 27 %, paga la persona mayor 21 %.', 'Cómo se paga una cena de empresa (una encuesta de Basement Ups; el artículo no indica la fecha).', '¿Cómo se paga una cena de empresa?', 'A partes iguales', 'Con cargo a la empresa', 'Paga la persona mayor'],
    world: ['Cómo tratan la cuenta cuatro países. Corea: suele pagar la persona de mayor rango. China: paga el anfitrión. Alemania: la propina es opcional y es habitual redondear. EE. UU.: la propina se añade aparte.', 'Varía según el país, la generación y la ocasión. Son solo tendencias.', 'Corea', 'Pagan los mayores / anfitriones', 'Los jóvenes dividen más', 'China', 'Suele pagar el anfitrión', 'Dividir: entre amigos cercanos', 'Alemania', 'La propina es opcional', 'Es habitual redondear', 'EE. UU.', 'La propina se suma a la cuenta', 'Comprueba si ya está incluida'],
    dutch: ['Dos teorías comparadas. No se ha encontrado ninguna prueba de la teoría del insulto de las guerras anglo-neerlandesas; se considera más probable un origen en la jerga estadounidense del siglo XIX.', '«Dutch treat» aparece por primera vez en 1873 y «go Dutch» en 1914.', 'La historia popular', 'Un insulto de las', 'guerras anglo-neerlandesas', '→ sin pruebas', 'La opinión más probable', 'Jerga estadounidense del siglo XIX', 'Primera vez en un periódico de 1873', '→ se discute qué significa «Dutch»'],
    history: ['Cronología: «kakushutsu» a finales del periodo Muromachi, «warimae» en 1737, «warimae kanjo» en 1867, «warikan» en 1925.', 'Los años son los ejemplos más antiguos confirmados en un gran diccionario japonés; no son necesariamente el momento en que la palabra empezó a usarse.', 'siglo XVI', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '«Warikan» es la forma abreviada de «warimae kanjo»'],
    nomanai: ['Tres formas: todos pagan lo mismo, los que no beben pagan algo menos, o las bebidas se cobran aparte.', 'No hay una única respuesta correcta. Decidan de antemano y pónganlo en la invitación.', 'Todos igual', 'Sencillo', 'pero puede causar quejas', 'Más barato para quien no bebe', '¥500–1.000 menos', 'Avíselo con antelación', 'Bebidas aparte', 'Cada uno paga lo que bebe', 'Da más trabajo'],
    alcohol: ['Ejemplos de alcohol puro: 500 ml de cerveza al 5 % son 20 g, 350 ml de chuhai al 7 % son 19,6 g, 500 ml de chuhai al 7 % son 28 g y un go (180 ml) de sake al 15 % son 21,6 g.', 'Fórmula: volumen (ml) × grado alcohólico ÷ 100 × 0,8. El grado varía según el producto.', 'Alcohol puro en bebidas habituales', 'Cerveza 5 % 500 ml', 'Lata de chuhai 7 % 350 ml', 'Lata de chuhai 7 % 500 ml', 'Sake 15 % 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Los cuatro pasos de un reparto escalonado.', 'Los pasos son siempre los mismos. Si cambia el número de personas, basta repetirlos en orden.', 'Cómo se calcula', 'Fijar el coste total', 'Decidir el descuento del organizador', 'Repartir la diferencia entre los demás', 'Redondear hacia arriba a ¥100 para evitar cambio'],
    'keisha-warikan#2': ['Ejemplo: ¥30.000, 10 personas, 2 organizadores a mitad de precio.', 'Las otras 8 pagan ¥3.400 y los organizadores ¥1.700. Se recaudan ¥600 de más.', 'Ejemplo (¥30.000, 10 personas)', 'Base: ¥30.000 ÷ 10 = ¥3.000', 'Organizadores a mitad: ¥1.500 × 2 = ¥3.000', 'Resto: ¥30.000 − ¥3.000 = ¥27.000', '¥27.000 ÷ 8 = ¥3.375 → ¥3.400', 'Total: 3.400×8 + 1.700×2 = ¥30.600'],
    'kanji-shukin-tips#1': ['Comparación de formas de tratar el resto al dividir ¥10.000 entre tres.', 'Los mismos ¥10.000 dejan una diferencia distinta según la regla.', 'Dividir ¥10.000 entre tres', '¥10.000 ÷ 3 = ¥3.333,33…', 'Hacia abajo: ¥3.333 × 3 = ¥9.999 (falta ¥1)', 'Hacia arriba: ¥3.334 × 3 = ¥10.002 (sobran ¥2)', 'A ¥100: ¥3.400 × 3 = ¥10.200 (sobran ¥200)'],
    'kanji-shukin-tips#2': ['Un orden de cobro que evita pagar por todos.', 'Anuncia primero el importe y guarda un registro para que luego no haya problemas.', 'Un orden que evita pagar por todos', 'Al reservar, pregunta si se puede dividir la cuenta', 'Anuncia antes el importe y cómo pagar', 'Cobra el mismo día o por adelantado', 'Anota quién pagó cuánto'],
    'joshi-futan#1': ['Encuesta sobre cómo se paga el coste de las cenas de empresa: a partes iguales 37 %, con cargo a la empresa 27 %, pagan los mayores 21 %.', 'Encuesta de Basement Ups (según el artículo citado).', '¿Quién paga las cenas de empresa?', 'Se divide la cuenta', 'Cargo a la empresa', 'Pagan los mayores'],
    'joshi-futan#2': ['Ejemplo con multiplicadores: jefes ×1,5, personal junior ×0,8, organizadores ×0,5.', 'Como se divide entre la suma de los multiplicadores, los mismos pasos sirven para cualquier número de personas.', 'Ejemplo (¥30.000, 10 personas)', 'Suma: 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Base: ¥30.000 ÷ 8,8 ≈ ¥3.409', 'Jefes (×1,5) ≈ ¥5.114 → ¥5.200', 'Junior (×0,8) ≈ ¥2.727 → ¥2.800', 'Organizadores (×0,5) ≈ ¥1.705 → ¥1.800', 'Total: 10.400 + 16.800 + 3.600 = ¥30.800'],
    'sekai-warikan#1': ['Resumen de cómo se paga en distintos países.', 'Solo tendencias generales. Dentro de un mismo país varía según la generación y la situación.', 'Cómo suele pagarse', 'Corea: pagan los mayores o el anfitrión (los jóvenes también dividen)', 'China: paga quien invita (el anfitrión)', 'Alemania: propina opcional; se redondea la cuenta', 'EE. UU.: la propina se suma a la comida'],
    'sekai-warikan#2': ['Ejemplo: dividir entre cuatro una cuenta de EE. UU. con propina.', 'El 18 % de propina es solo un ejemplo; los porcentajes reales varían según el lugar.', 'Dividir con propina (4 personas, $100)', 'Comida: $100', 'Propina (p. ej. 18 %): $100 × 0,18 = $18', 'Total: $100 + $18 = $118', 'Por persona: $118 ÷ 4 = $29,50'],
    'going-dutch#1': ['Cronología de la expresión «Dutch».', 'La teoría de las guerras del siglo XVII es una historia popular sin pruebas.', 'Cronología de «Dutch»', 'Siglo XVII: ¿de las guerras anglo-neerlandesas? (sin pruebas)', '1873: primer «Dutch treat» (periódico de EE. UU.)', '1914: se documenta «go Dutch»', 'Hoy: «split the bill» también es habitual'],
    'warikan-rekishi#1': ['Años desde el primer registro de cada palabra hasta 2026.', 'Contados desde el año de primer uso según el diccionario; las palabras pueden ser más antiguas.', 'Qué «edad» tienen las palabras (hasta 2026)', 'Warimae: 2026 − 1737 = 289 años', 'Warimae-kanjō: 2026 − 1867 = 159 años', 'Warikan: 2026 − 1925 = 101 años'],
    'nomanai-hito#1': ['Ejemplo: ¥1.000 menos para quien no bebe.', 'El descuento lo reparten entre sí los que beben.', 'Ejemplo (menú de ¥5.000, 12 personas)', 'Descuento: ¥1.000 × 3 = ¥3.000', 'Extra por persona que bebe: ¥3.000 ÷ 9 ≈ ¥333', 'Quienes beben: 5.000 + 333 = ¥5.333 → ¥5.400', 'Quienes no beben: 5.000 − 1.000 = ¥4.000', 'Total: 5.400×9 + 4.000×3 = ¥60.600'],
    'jun-arukoru#1': ['Alcohol puro calculado con la fórmula.', 'Fórmula: ml × grado (%) ÷ 100 × 0,8. Comprueba el grado en la etiqueta.', 'Aplicando la fórmula', 'Cerveza 5 % 500 ml: 500×5÷100×0,8 = 20 g', 'Chuhai 7 % 350 ml: 350×7÷100×0,8 = 19,6 g', 'Chuhai 7 % 500 ml: 500×7÷100×0,8 = 28 g', 'Sake 15 % 180 ml: 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['Preparativos para que quien no bebe se sienta cómodo.', 'Lo primero es no presionar a nadie para que beba.', 'Que quien no bebe se sienta a gusto', 'Escribe «hay bebidas sin alcohol» en la invitación', 'Al sentarse, pregunta primero qué quiere beber cada uno', 'No presiones ni sirvas bebida a los demás', 'Fija de antemano un descuento para quien no bebe'],
    'kousei-haibun#0': ['Ejemplo de D’Hondt: 6 escaños entre 4 partidos.', 'Divide los votos entre 1, 2, 3… y toma los 6 resultados más grandes.', 'Ejemplo de D’Hondt (6 escaños)', 'A 10.000: 10.000 / 5.000 / 3.333 / 2.500 → 4 escaños', 'B 4.500: 4.500 / (2.250) → 1 escaño', 'C 3.000: 3.000 / (1.500) → 1 escaño', 'D 1.000: (1.000) → 0 escaños', 'Los seis mayores: 10.000, 5.000, 4.500, 3.333, 3.000, 2.500'],
    'kousei-haibun#1': ['Pasos del método D’Hondt.', 'Si sigues los pasos, cualquiera obtiene el mismo resultado.', 'D’Hondt en cuatro pasos', 'Divide el número de cada grupo entre 1, 2, 3…', 'Ordena todos los resultados de mayor a menor', 'Toma desde arriba tantos como tengas para repartir', 'La cantidad que le toca a cada grupo es su parte'],
    'kousei-haibun#2': ['Ejemplo: 10 premios para 3 departamentos (12, 7 y 3 personas).', 'Aquí tanto D’Hondt como el resto mayor dan 6, 3 y 1.', '10 premios (A 12, B 7, C 3 personas)', 'D’Hondt A: 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B: 7, 3,5, 2,33 → 3 / C: 3 → 1', 'Resto mayor: 22 ÷ 10 = 2,2 personas por premio', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'El último premio para A (mayor fracción, ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Comparación de cuántas veces el precio base paga cada invitado según cambia el excedente.', 'Ejemplo: ¥30.000, 10 personas (1 organizador). El aviso aparece a partir de 1,2.', '¿Cuántas veces el precio base?', 'Todos igual', 'Org. gratis, excedente ¥0', 'Org. gratis, excedente ¥3.000', 'Org. gratis, excedente ¥6.000'],
    'kaihi-takasugi#1': ['Ejemplo de precio base y múltiplo.', 'Con ¥3.000 de excedente, los invitados pagan unas 1,23 veces el precio base.', 'Ejemplo (¥30.000, 10 personas, organizador gratis)', 'Precio base: 30.000 ÷ 10 = ¥3.000', 'Excedente de ¥3.000: repartir ¥33.000 entre 9', '33.000 ÷ 9 = ¥3.667 → ¥3.700', 'Múltiplo: 3.700 ÷ 3.000 ≈ 1,23', 'Supera 1,2, así que aparece un aviso'],
    'kaihi-takasugi#2': ['Qué escribir en la invitación.', 'La gente acepta mejor un importe cuando conoce el motivo.', 'Qué escribir en la invitación', 'Indica el coste total y el número de personas', 'Menciona el descuento del organizador, si lo hay', 'Menciona la unidad de redondeo (p. ej. ¥100)', 'Si hay excedente, di para qué es'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Cómo repartir la cuenta de forma escalonada: descuento del organizador y redondeo, con ejemplos',
      description: 'Qué es el reparto escalonado («keisha warikan»), cómo calcularlo paso a paso con cifras reales, qué hacer con lo que sobra al redondear y qué antigüedad tiene la palabra «warikan».',
      lead: 'En un reparto escalonado cada persona paga una cantidad distinta. La forma más habitual es darle un descuento al organizador (el «kanji»).',
      sections: [
        { h: '¿Qué es un reparto escalonado?', p: [
          'En un reparto normal, todos pagan lo mismo. En un reparto escalonado, la cantidad depende del papel o del puesto. Por ejemplo, el organizador que reservó el local y cobró el dinero paga menos.',
          'No hay una regla fija. «El organizador paga la mitad» o «el jefe paga 1,5 veces» son casos típicos, pero pónganse de acuerdo en algo con lo que todos estén a gusto.',
        ] },
        { h: 'Los pasos', p: [
          '(1) Decidir el coste total. (2) Decidir el descuento del organizador. (3) Repartir entre los demás participantes la diferencia que deja ese descuento. (4) Redondear hacia arriba a ¥100 o similar para que haga falta poco cambio.',
          'El paso (3) es donde el cálculo a mano falla, porque el resultado casi nunca sale exacto. Una calculadora lo evita.',
        ] },
        { h: 'Ejemplo: ¥30.000, 10 personas, 2 organizadores a mitad de precio', p: [
          'El importe base es ¥30.000 ÷ 10 = ¥3.000. Si los 2 organizadores pagan la mitad (¥1.500), entre los dos aportan solo ¥3.000. Los otros ¥27.000 deben pagarlos las otras 8 personas: ¥3.375 cada una.',
          'Redondeando hacia arriba a ¥100, las otras 8 pagan ¥3.400 cada una y los organizadores ¥1.700 cada uno (la mitad, redondeada igual). El total es ¥3.400 × 8 + ¥1.700 × 2 = ¥30.600, es decir, ¥600 más que el coste.',
          'Decidan qué se hace con esos ¥600 antes de cobrar: pasarlos al siguiente evento o que se los quede el organizador.',
        ] },
        { h: 'Cosas a tener en cuenta', p: [
          'Avisa a todos del descuento antes de cobrar, con un motivo breve, y les costará menos aceptarlo.',
          'Si la diferencia es grande, a algunos les parecerá injusto. Después del descuento, comprueba cuántas veces el importe base pagan los demás. Kanji Warikan muestra esa proporción en el resultado.',
        ] },
        { h: 'Nuestras cuentas: ¿cuánto más pagan los demás si el organizador paga la mitad o nada?', p: [
          'Calculamos con la calculadora de esta web una quedada de ¥4.000 por persona (total = ¥4.000 × personas) con 1 organizador, redondeando hacia arriba a ¥100.',
          'Con el organizador a mitad de precio, los demás pagaron ¥4.600 siendo 4 (1,15×), ¥4.400 siendo 6 (1,10×), ¥4.300 siendo 10 (1,07×) y ¥4.200 siendo 20 (1,05×). Con el organizador gratis, pagaron ¥5.400 siendo 4 (1,35×), ¥4.800 siendo 6 (1,20×), ¥4.500 siendo 10 (1,13×) y ¥4.300 siendo 20 (1,07×).',
          'Donde de verdad se nota es en los grupos pequeños. A partir de 10 personas, aunque el organizador no pague, cada uno pone solo unos ¥500 más.'
        ] },
        { h: 'Nuestra regla práctica: si pasa de 1,2×, cambia el descuento', p: [
          'En las cifras de arriba, con un organizador gratis los demás llegan a 1,2 veces el importe base cuando el grupo es de 6 o menos. Ahí ya es normal que alguien piense que se pasa un poco.',
          'Cambia de gratis a mitad de precio, o reparte el papel de organizador entre 2 personas. Decidirlo mirando el dato de «veces el importe base» que da el resultado hace la conversación mucho más fácil.'
        ] },
      ],
      tips: [
        { h: '«Warikan» es la forma corta de «warimae kanjo»', p: 'Los diccionarios dicen que «warikan» es una abreviatura de «warimae kanjo». Se dice que los primeros ejemplos confirmados en el Nihon Kokugo Daijiten son de 1737 para «warimae», de 1867 para «warimae kanjo» y de 1925 para «warikan». Así que la palabra es anterior a la era Showa.' },
        { h: 'Decide quién se queda lo que sobre antes de que sobre', p: 'Cuando el redondeo hacia arriba deja unos cientos de yenes, empiezan las preguntas de «¿de quién es?». Una línea en el aviso de cobro —«lo que sobre es para el organizador» o «pasa al próximo evento»— evita discusiones.' },
      ],
      faq: [
        { q: '¿Desde cuántas personas se puede hacer un reparto escalonado?', a: 'Desde 2 personas. Cuantas más personas haya, menor es la parte del descuento que le toca a cada una.' },
        { q: '¿De qué tamaño debe ser el descuento del organizador?', a: 'No hay regla. La mitad o gratis son ejemplos habituales, pero decidanlo junto con los participantes.' },
        { q: '¿Qué hago con el dinero que sobra por redondear hacia arriba?', a: 'Decídelo antes de cobrar. Puedes pasarlo al siguiente evento o dejar que se lo quede el organizador.' },
        { q: '¿Se puede calcular un reparto escalonado con una app o herramienta online?', a: 'Sí. En Kanji Warikan introduces el coste, el número de personas y el descuento del organizador, y te dice cuánto paga cada invitado y cada organizador, redondeado a ¥100 o similar. No hace falta registrarse.' },
      ],
      sources: ['MoneyForward: origen de «warikan» (presenta los años de primera aparición del Nihon Kokugo Daijiten; en japonés)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Cinco consejos para cobrar más fácil como organizador: redondeo y pago sin efectivo',
      description: 'Cinco consejos para reducir fracciones, cambio y adelantos de dinero propio. Incluye las cuatro formas de tratar las fracciones y resultados de una encuesta sobre pagos sin efectivo.',
      lead: 'Cobrar el dinero es lo que más preocupa a quien organiza. Unos pequeños hábitos pueden aliviar la carga.',
      sections: [
        { h: '1. Fija primero la regla de redondeo', p: [
          'Las fracciones se pueden tratar de cuatro maneras: redondear hacia abajo, hacia arriba, que lo ajuste el organizador o un reparto escalonado. Al dividir ¥10.000 entre 3 personas sale ¥3.333,33…: redondeando hacia abajo (¥3.333) faltan ¥1 y redondeando hacia arriba (¥3.334) sobran ¥2.',
          'La diferencia es de unos pocos yenes a unos cientos, pero decidir de antemano quién la absorbe y qué se hace con lo que sobra hace el cobro mucho más fluido.',
        ] },
        { h: '2. Redondea a ¥100', p: [
          'Redondear hacia arriba a ¥100 casi elimina el cambio que hay que devolver, pero deja unos cientos de yenes de sobra. Escribe en el aviso si ese extra pasa al siguiente evento o se lo queda el organizador.',
        ] },
        { h: '3. Anuncia el importe con antelación', p: [
          'Si avisas del importe antes del día, la gente puede preparar la cartera. Si cobras sin efectivo, envía la cuenta o el identificador de pago junto con el aviso.',
        ] },
        { h: '4. Reduce los adelantos', p: [
          'Si el organizador lo paga todo por adelantado, la carga es grande y además corre el riesgo de que no llegue el dinero. En grupos grandes, pregunta al restaurante al reservar si se puede dividir la cuenta.',
        ] },
        { h: '5. Deja el cálculo y el registro a una herramienta', p: [
          'Los repartos escalonados y los descuentos son fáciles de equivocar a mano. Una calculadora da las respuestas rápido y bien. Si guardas en Mi página quién pagó cuánto, podrás consultarlo la próxima vez.',
        ] },
        { h: 'Nuestras cuentas: ¿cuánto crece lo que sobra si redondeas a más?', p: [
          'Para un grupo de 10, calculamos todos los costes de ¥20.000 a ¥60.000 en pasos de ¥10 (sin descuento, redondeando hacia arriba). Lo que sobró de media fue ¥45 con unidad de ¥10, ¥495 con ¥100, ¥2.494 con ¥500 y ¥4.994 con ¥1.000.',
          'Con 20 personas, de media ¥995 con ¥100 y ¥9.994 con ¥1.000. A grandes rasgos, lo que sobra de media es «personas × unidad ÷ 2». Redondear a ¥1.000 facilita el cambio, pero puede sobrar casi ¥10.000, así que decide antes para qué es.'
        ] },
        { h: 'Un truco: una cuota que acaba en 500 necesita una sola moneda de cambio', p: [
          'Si la gente paga con billetes de ¥1.000, ¥3.300 o ¥4.300 necesitan ¥700 de cambio: 3 monedas (una de ¥500 y dos de ¥100). ¥3.400 necesita 2. ¥3.500 o ¥4.500, una sola moneda de ¥500.',
          'Para 10 personas basta con preparar 10 monedas de ¥500. Si el presupuesto tiene algo de margen, redondear a ¥500 merece la pena.'
        ] },
      ],
      tips: [
        { h: 'Cobrar sin efectivo sigue siendo minoritario', p: 'En una encuesta de Ateam de 2022 (personas de 15 años o más, 645 respuestas), el 25,4 % había usado pagos sin efectivo al entregar el dinero a quien cobraba: aproximadamente 1 de cada 4. El método más habitual fue la transferencia individual con PayPay.' },
        { h: 'Los resultados cambian mucho según a quién se pregunte', p: 'En una encuesta de 2024 a empleados de SoftBank, casi el 70 % dividía la cuenta con transferencias de PayPay. En cambio, Forbes JAPAN informó de que «más del 80 % sigue pagando en efectivo». Cada grupo da resultados distintos, así que no puedes dar por hecho que tu grupo paga sin efectivo. Deja el efectivo como opción al cobrar.' },
      ],
      faq: [
        { q: '¿Es mejor cobrar antes o el mismo día?', a: 'En un grupo grande, cobrar antes por transferencia puede ser más fácil. En un grupo pequeño, el mismo día está bien. Elige según el ambiente del evento.' },
        { q: '¿Y si alguien no paga?', a: 'Mantén la calma y contacta con esa persona de forma individual. Enseñarle el desglose del importe ayuda.' },
        { q: '¿Cuál es la forma más cómoda de cobrar la cuota?', a: 'Avisar del importe con antelación y cobrar en la entrada, o pedir que lo envíen antes con una app de pagos. En los dos casos, redondear a ¥100 o similar reduce el cambio.' },
      ],
      sources: ['Ateam: encuesta sobre el reparto sin efectivo (junio de 2022; en japonés)', 'SoftBank News (29 de enero de 2024; en japonés)', 'Forbes JAPAN: «Más del 80 % de los repartos de cuenta sigue siendo en efectivo» (en japonés)', 'Curythm: cómo tratar las fracciones, comparación de 4 métodos (en japonés)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Que el jefe pague más en las cenas de trabajo: fijar la proporción con multiplicadores',
      description: 'Cómo decidir cuánto más paga un jefe o un compañero veterano en una cena de trabajo usando multiplicadores, con un ejemplo y resultados de encuestas sobre cómo se pagan estas cenas.',
      lead: 'En las cenas de trabajo, los jefes y los veteranos suelen pagar más. No hay una proporción establecida, así que aquí van algunas formas de pensarlo.',
      sections: [
        { h: 'No hay una regla fija', p: [
          'Ninguna ley ni norma dice cuánto más debe pagar un jefe. Decidan según la costumbre de la empresa y del departamento, el importe y cómo se sienten los participantes.',
        ] },
        { h: 'Los multiplicadores simplifican el cálculo cuando cambia el número de personas', p: [
          '(1) Fija un importe base. (2) Decide, para cada puesto, cuántas veces el importe base paga. (3) Divide el coste entre la suma de los multiplicadores. Si cambia el número de personas, repite estos tres pasos.',
          'Ejemplo: ¥30.000, 10 personas. 2 jefes ×1,5, 6 empleados junior ×0,8, 2 organizadores ×0,5. Los multiplicadores suman 2×1,5 + 6×0,8 + 2×0,5 = 8,8. El importe base es ¥30.000 ÷ 8,8 ≈ ¥3.409.',
          'Los jefes pagan unos ¥5.114, los junior unos ¥2.727 y los organizadores unos ¥1.705. Redondeando hacia arriba a ¥100: jefes ¥5.200, junior ¥2.800, organizadores ¥1.800. El total es ¥10.400 + ¥16.800 + ¥3.600 = ¥30.800, es decir, ¥800 de más.',
        ] },
        { h: 'No te pases con los multiplicadores', p: [
          'Si la diferencia es grande, la cena acaba siendo solo para quien se la puede permitir. Empezar con ×1,2–1,5 para los jefes facilita el ajuste. Es una orientación aproximada, no una regla.',
        ] },
        { h: 'Avisa con antelación', p: [
          'Explica de antemano el motivo de los importes tanto a los jefes como a los junior. Enterarse en el momento de la cuenta hace difícil pagar de buena gana.',
        ] },
        { h: 'Nuestras cuentas: con el jefe a 1,5×, los demás solo ahorran ¥200', p: [
          'En una cena de ¥40.000 para 10 con 1 jefe, la base es ¥4.000 por cabeza. A 1,5× el jefe paga ¥5.800 y los demás ¥3.800; a 2×, ¥7.300 y ¥3.700; a 3×, ¥10.000 y ¥3.400.',
          'El jefe pone ¥1.800 más, pero cada uno de los demás solo ahorra ¥200. Con 5 personas el ahorro es de ¥300; con 20, de ¥100. En un grupo grande, lo que pone de más el jefe es más un gesto que una rebaja, y eso cambia la forma de pedírselo.'
        ] },
        { h: 'Da las gracias por lo que hizo posible, no por la cantidad', p: [
          '«Gracias por pagar más» a secas suena algo formal. Algo como «gracias a ti los nuevos pagaron solo ¥3.800 y los de segundo año pudieron venir sin problema» llega mucho mejor.',
          'Funciona bien hacerlo en 2 momentos: unas palabras del organizador al final de la cena y un mensaje al día siguiente.'
        ] },
      ],
      tips: [
        { h: 'La forma más habitual de pagar las cenas de trabajo es a partes iguales', p: 'En una encuesta de Basement Ups, las formas de pagar el coste de las cenas de empresa fueron: a partes iguales 37 %, con cargo a la empresa 27 %, paga la persona mayor 21 % (el artículo que la presenta no indica la fecha). «Paga el jefe por todos» no es el patrón principal.' },
        { h: 'Algo más de la mitad quiere que el jefe invite', p: 'En una encuesta de 2017 de Mynavi News (303 personas), el 57,8 % dijo que le gustaría que su jefe le invitara y el 42,2 % dijo que no. Más de 4 de cada 10 no lo esperan. Aunque un jefe pague más, mantener el importe en un nivel en el que sea fácil dar las gracias incomoda menos.' },
      ],
      faq: [
        { q: '¿Cuánto más suele pagar un jefe?', a: 'No hay una cifra estándar. Existen ejemplos como ×1,2–1,5, pero sigue las costumbres de tu empresa.' },
        { q: '¿Kanji Warikan admite multiplicadores?', a: 'Kanji Warikan permite fijar el descuento del organizador y el excedente. También muestra cuántas veces el importe base pagan los demás.' },
        { q: '¿Cómo le pido al jefe que pague más?', a: 'Lo habitual es que el organizador lo consulte antes: «¿Te parecería bien poner un poco más esta vez?». Proponer una proporción o una cantidad le facilita decidir.' },
      ],
      sources: ['Financial Field: «Mi subordinado se convirtió en mi jefe…» (encuesta de Basement Ups; en japonés)', 'Mynavi News: «¿Quieres que tu jefe te invite?» (2017; en japonés)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Cómo se divide la cuenta en el mundo: Corea, China, Alemania y EE. UU.',
      description: 'En Corea paga el mayor, en China el anfitrión, en Alemania la propina es opcional y es habitual redondear, y en EE. UU. se añade la propina. Diferencias culturales al pagar la cuenta, con fuentes.',
      lead: 'Aunque dividir la cuenta sea normal en Japón, las ideas sobre «quién paga» cambian mucho en el mundo. Es útil antes de un viaje de trabajo, de estudiar en el extranjero o de comer con amigos extranjeros.',
      sections: [
        { h: 'Corea: suelen pagar los mayores y los anfitriones, pero está cambiando', p: [
          'Una cena de empresa en Corea se llama «hoesik». Según el Korea JoongAng Daily, sigue siendo habitual que pague por todos la persona de mayor rango o el anfitrión de la reunión (sobre todo en los negocios).',
          'Mientras tanto, los jóvenes dividen cada vez más la cuenta. El Korea Times informa de que la generación Z tiende a pagar solo lo que ha pedido cada uno, lo que puede parecer frío a las generaciones mayores, acostumbradas a turnarse para pagar.',
        ] },
        { h: 'China: paga el anfitrión; dividir es para relaciones cercanas', p: [
          'En China, quien invita (el anfitrión) paga enseguida sin fijarse en el importe, lo que muestra sinceridad. Algunas explicaciones señalan que dividir (AA) puede verse como calcular, salvo entre amigos muy cercanos.',
          'Entre amigos también es habitual turnarse para invitarse. En ciudades como Pekín y Shanghái los jóvenes sí dividen las cuentas, ayudados por las funciones de dividir de las aplicaciones de pago. Pero las diferencias entre ciudades y generaciones son grandes, así que es más seguro no generalizar.',
        ] },
        { h: 'Alemania: la propina es opcional; es habitual redondear', p: [
          'La información turística oficial de Berlín dice que la propina es voluntaria: una costumbre, no una obligación. Los restaurantes no suelen añadir un cargo por servicio a la cuenta, así que en restaurantes y cafeterías informales lo habitual es redondear al siguiente importe.',
        ] },
        { h: 'EE. UU.: la propina se suma a la comida', p: [
          'En los restaurantes de EE. UU. la propina se añade al coste de la comida. En muchos sitios puedes elegir el porcentaje de la propina en la pantalla de pago. Puede que la «gratuity» o el «service charge» ya estén incluidos en la cuenta, así que compruébalo.',
          'Al dividir, decidan de antemano si la propina se reparte a partes iguales o en proporción a lo que comió cada uno.',
        ] },
        { h: 'Nuestras cuentas: una cena de ¥48.000 para 8, pagada como en 4 países', p: [
          'A partes iguales, al estilo japonés, salen ¥6.000 por persona. Si se añade un 18 % de propina, como en un restaurante de Estados Unidos, el total es ¥56.640, o ¥7.080 cada uno; con un 20 %, ¥7.200 cada uno.',
          'Si 2 personas mayores pagan 1,5 partes, como suele pasar en Corea, ellas pagan ¥8.000 y las otras 6, ¥5.400. Si cada uno paga lo suyo, como es habitual en Alemania, depende de lo que se pida. La misma cena puede variar más de ¥1.000 por persona según cómo se pague.'
        ] },
        { h: 'Con amigos de fuera, decidirlo en la primera frase', p: [
          'Con gente de otra cultura de pago, dejarlo claro al sentarse lo simplifica todo. «Shall we split it evenly?» o «Separate checks?» son formas sencillas de preguntarlo.',
          'En países con propina, decir desde el principio «lo dividimos con la propina incluida» evita volver a hacer cuentas al final.'
        ] },
      ],
      tips: [
        { h: 'En China, las aplicaciones ayudan a dividir', p: 'Las aplicaciones de pago chinas tienen funciones para dividir. Según las explicaciones, Alipay tiene una función «AA» y WeChat tiene una función de dividir dentro de los chats de grupo. Las aplicaciones reducen la barrera psicológica de dividir.' },
        { h: 'Incluso dentro de un mismo país, las generaciones difieren', p: 'En Corea los jóvenes dividen más, y también en las ciudades chinas. No des por hecho que «en este país se hace así»; preguntar «¿cuenta separada o junta?» es lo más seguro.' },
      ],
      faq: [
        { q: '¿Es de mala educación dividir la cuenta en el extranjero?', a: 'Depende del país y de la ocasión. En China puede evitarse dividir con alguien con quien no hay confianza. Si dudas, pregunta antes por su costumbre.' },
        { q: '¿Cómo se trata la propina al dividir?', a: 'Puedes repartirla a partes iguales o según lo que comió cada uno. Decidirlo de antemano facilita el pago.' },
        { q: '¿Cómo se divide la cuenta en Corea?', a: 'Sigue pesando la costumbre de que pague la persona de más edad o quien invita, aunque se dice que dividir se está extendiendo entre los jóvenes. Depende de la relación, así que preguntar es lo más seguro.' },
      ],
      sources: ['Korea JoongAng Daily: «Yo me encargo. ¡Invito yo!»', 'Korea Times: la generación Z divide el coste exacto', 'eChineseLearning: cuándo pagar a medias (AA)', 'Berlin.de: la propina', 'JAL Card: la propina en EE. UU. (en japonés)'],
    },
    {
      slug: 'going-dutch',
      title: '¿Por qué dividir la cuenta es «going Dutch»? El mito y lo que se sabe',
      description: 'El origen de «going Dutch». ¿Hay pruebas de la popular historia del insulto de las guerras anglo-neerlandesas? Lo que dicen diccionarios y fuentes de etimología, en lenguaje sencillo.',
      lead: 'La expresión inglesa para dividir la cuenta es «going Dutch». ¿Por qué los neerlandeses?',
      sections: [
        { h: 'Significado: cada uno paga su parte', p: [
          '«Dutch treat» y «going Dutch» significan que cada persona paga lo suyo en lugar de que una sola pague por todos. Equivale al japonés «warikan».',
        ] },
        { h: 'La historia popular: las guerras anglo-neerlandesas', p: [
          'Una historia muy extendida cuenta que, durante las guerras del siglo XVII entre Inglaterra y los Países Bajos, los ingleses se burlaban de los neerlandeses por tacaños y así nació la expresión. Atlas Obscura, una revista web, también presenta la posibilidad de que esa rivalidad sea el origen.',
        ] },
        { h: 'La visión de los diccionarios: no se han encontrado pruebas', p: [
          'Dictionary.com dice que no ha encontrado ninguna prueba que respalde esa historia. «Dutch treat» se registra por primera vez en un periódico de Misuri en 1873, y la opinión más sólida es que se trata de una expresión estadounidense del siglo XIX. La forma verbal «go Dutch» se registra en 1914.',
          'Dictionary.com explica que «Dutch» aquí quizá no se refiera a los habitantes de los Países Bajos, sino a los «Pennsylvania Dutch» (inmigrantes de ascendencia alemana y suiza). Otra fuente explica que «Dutch» se usaba con el sentido de alemán. Así que incluso hay opiniones distintas sobre a qué se refiere «Dutch».',
        ] },
        { h: 'Una nota sobre su uso', p: [
          'En una conversación con extranjeros, decir «Let’s split the bill.» te permite no preocuparte por el origen de la expresión.',
        ] },
        { h: 'Mensajes de ejemplo para cobrar en inglés', p: [
          '«It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine.» (Sale a tanto por persona; págame antes del viernes, en efectivo o por PayPay.)',
          'Si los organizadores tienen descuento, añade el motivo para que nadie lo malinterprete: «The organizers pay a little less, so it is 4,300 yen for everyone else.»'
        ] },
        { h: '¿Cómo se dice en inglés un reparto escalonado?', p: [
          'No hay una palabra única para un reparto en el que cada uno paga distinto. «Split it unevenly» o «split it by ratio» transmiten la idea.',
          'Decir cuántas partes paga alguien, como en «The boss pays 1.5 shares.», es concreto y fácil de seguir.'
        ] },
      ],
      tips: [
        { h: 'Hay otras expresiones inglesas para lo mismo', p: '«Split the bill» y «Let’s split it» significan simplemente dividir la cuenta y las entiende cualquiera. No usan «Dutch», así que no tienes que preocuparte por la etimología.' },
        { h: 'Cuidado con las etimologías entretenidas', p: 'Las historias divertidas sobre el origen de las palabras se difunden con facilidad y a menudo se vuelven creencia común sin pruebas. Como aquí, los redactores de diccionarios a veces escriben «sin pruebas». Es más exacto decir «se dice que hay una teoría según la cual…».' },
      ],
      faq: [
        { q: '¿«Going Dutch» es un insulto?', a: 'Una de las teorías sobre su origen es que se burlaba de los neerlandeses, así que a algunas personas les importa. No se conoce el origen real, de modo que «split the bill» es una alternativa segura.' },
        { q: '¿Desde cuándo se usa?', a: 'Se dice que el ejemplo más antiguo de «Dutch treat» es de un periódico estadounidense de 1873, y «go Dutch» tiene un registro de 1914.' },
        { q: '¿Cuál es la expresión inglesa más común para dividir la cuenta?', a: '«Split the bill» es la más usada. «Go Dutch» también se entiende, aunque a algunos les suena algo anticuada.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'Historia y origen de «warikan»: de «kakushutsu» a «warikan»',
      description: '¿Qué antigüedad tiene la palabra «warikan»? La seguimos por los años de primera aparición en los diccionarios: «kakushutsu» a finales del periodo Muromachi, «warimae» en el periodo Edo y «warikan» a comienzos de la era Showa.',
      lead: 'La palabra «warikan», que usas sin pensar, es la forma más reciente de palabras que se remontan al periodo Muromachi (antes de 1573).',
      sections: [
        { h: 'Finales del periodo Muromachi: «kakushutsu»', p: [
          'A finales del periodo Muromachi (siglo XVI), se llamaba «kakushutsu» a que cada persona aportara un poco de dinero o de bienes. No significaba dividir a partes iguales: cada uno daba lo que podía.',
        ] },
        { h: '1737: «warimae»', p: [
          'Según el Nihon Kokugo Daijiten, el ejemplo más antiguo de «warimae», que significa una parte igual, es de 1737, a mediados del periodo Edo. «Warimae» es la parte asignada a cada persona cuando se recoge o se reparte dinero.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          'Se dice que el ejemplo más antiguo de «warimae kanjo» es de 1867 (los últimos años del periodo Edo). Se dice que el acortamiento «warikan» es de 1925 (el final de la era Taisho). Se dice que la grafía «割り勘» se extendió a comienzos de la era Showa.',
        ] },
        { h: 'El «warikan» actual se remonta a unos 100 años', p: [
          'La palabra «warikan» se puede rastrear hasta registros de hace unos 100 años. Sin embargo, el año de primera aparición en el diccionario es «el ejemplo más antiguo confirmado», no necesariamente el año en que la palabra empezó a usarse. Puede que se usara antes.',
        ] },
        { h: 'Contando años: cuánto tardó la palabra en acortarse', p: [
          'Si se ponen en fila los primeros ejemplos de los diccionarios, pasaron 130 años de «warimae» (1737) a «warimae kanjo» (1867), y 58 de ahí a «warikan» (1925). En 2026, «warikan» cumple 101 años documentados.',
          'Se ve cómo una palabra larga se va acortando con el uso. Hoy también se escribe a menudo en katakana.'
        ] },
        { h: 'Otras palabras para warikan y cuándo usarlas', p: [
          'Para un reparto igual, «kinto-wari» o «atama-wari»; para pagar solo lo consumido, «jippi seisan» o «kakuji barai»; para importes distintos según el papel, «keisha warikan». Usar la palabra adecuada evita malentendidos.',
          'En un aviso de cobro, un simple «warikan» se entiende casi siempre como «a partes iguales». Si los importes cambian, di «reparto escalonado» desde el principio.'
        ] },
      ],
      tips: [
        { h: 'No se pudo confirmar la teoría de que viene de «dividir la cuenta»', p: 'A menudo se ve la explicación de que «warikan viene de “dividir la cuenta”», pero en lo que hemos revisado no encontramos ninguna afirmación que la respalde directamente. Los diccionarios dicen que es una abreviatura de «warimae kanjo».' },
        { h: 'Desde el periodo Edo ha habido varias palabras para la misma idea', p: 'El mismo significado se ha expresado como «kakushutsu», «warimae» y «warimae kanjo», cambiando un poco con la época. El reparto escalonado de hoy puede verse como una forma nueva que añade las diferencias de puesto a la idea del reparto igual.' },
      ],
      faq: [
        { q: '¿Dividir la cuenta es una costumbre exclusivamente japonesa?', a: 'No. El inglés tiene «going Dutch» y «split the bill». Pero quién paga cambia según el país.' },
        { q: '¿Qué significa «kan» en «warikan»?', a: 'Los diccionarios dicen que es la forma corta de «warimae kanjo», y se considera que la «kan» es la de «kanjo» (cuenta).' },
        { q: '¿Qué otras palabras significan warikan?', a: '«Kinto-wari», «atama-wari», «kakuji barai», «jippi seisan» y «keisha warikan» son habituales. Elegir la que corresponde al método evita confusiones al cobrar.' },
      ],
      sources: ['MoneyForward: origen de «warikan» (presenta los años de primera aparición del Nihon Kokugo Daijiten; en japonés)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Cómo deben pagar quienes no beben: lo mismo, menos o cuenta aparte',
      description: 'Tres formas de que paguen quienes no beben en una cena con bebida, con lo bueno y lo malo de cada una. En una encuesta, más del 30 % estaba descontento con el pago en las cenas de empresa.',
      lead: '¿Es justo que quienes beben y quienes no beben paguen lo mismo? Es un tema con el que los organizadores suelen tener dificultades.',
      sections: [
        { h: 'Tres formas', p: [
          '(1) Todos pagan lo mismo. Es lo más sencillo, pero quienes no beben suelen quedar descontentos. (2) Quienes no beben pagan algo menos. Es habitual un descuento de ¥500–1.000. (3) Las bebidas en una cuenta aparte. Es justo porque cada uno paga lo que bebió, pero da más trabajo.',
        ] },
        { h: 'Ejemplo para (2)', p: [
          'Ejemplo: un menú con bebida libre de ¥5.000 para 12 personas (9 beben, 3 no). Se descuentan ¥1.000 a las 3 personas que no beben. Estas pagan en total ¥3.000 menos, y esa diferencia la reparten las 9 que beben. ¥3.000 ÷ 9 ≈ ¥333, así que quienes beben pagan ¥5.333, redondeado hacia arriba a ¥5.400. Quienes no beben pagan ¥4.000.',
          'El total es ¥5.400 × 9 + ¥4.000 × 3 = ¥60.600, es decir, ¥600 más que el coste de ¥60.000.',
        ] },
        { h: 'Decidirlo de antemano y escribirlo en la invitación', p: [
          'Si alguien dice después de la cena «los que beben deberían pagar más», se arma una discusión. Si la invitación tiene una línea —«quien no beba tiene ¥1.000 de descuento»—, los participantes pueden elegir por sí mismos.',
        ] },
        { h: 'No empujes a beber', p: [
          'Hay muchos motivos para no beber: la constitución, conducir, la salud. Aunque no preguntes el motivo, ofrecer una opción «más barata» permite que quienes no beben participen a gusto.',
        ] },
        { h: 'Nuestras cuentas: quien no bebe, con un 30 % de descuento o a mitad de precio', p: [
          'Para una cena de ¥50.000 con 10 personas, redondeando a ¥100: con 1 persona que no bebe al 30 % de descuento, quienes beben pagan ¥5.200 y ella ¥3.600. Con 2, ¥5.400 y ¥3.700; con 3, ¥5.600 y ¥3.900.',
          'A mitad de precio, con 2 que no beben salen ¥5.600 para quienes beben y ¥2.800 para ellas; con 3, ¥5.900 y ¥2.900. Si hay 3 o más que no beben, un 30 % de descuento en vez de la mitad deja el extra de quienes beben en unos ¥600 por cabeza.'
        ] },
        { h: 'Una línea para poner en el aviso', p: [
          '«Quien no bebe paga ¥3.600 (se descuenta la parte de barra libre).» Poner juntos el importe y el motivo evita que nadie tenga que sacar el tema.',
          'Cada uno tiene sus razones para no beber. Escribir solo «quien no bebe» permite elegir sin dar explicaciones.'
        ] },
      ],
      tips: [
        { h: 'Más del 30 % estaba descontento con el pago en las cenas con bebida', p: 'En una encuesta de pring de 2018, más del 30 % de las personas estaba descontento con el pago en las cenas de empresa, y se comunicaron problemas como gente que se iba sin pagar.' },
        { h: 'Todavía se oye el descontento por «lo mismo para quien no bebe»', p: 'Un artículo de Mynavi News de 2026 también presentó el descontento por que quienes no beben paguen lo mismo que quienes beben, y voces que no pueden aceptarlo como «una extensión del trabajo» (en el artículo no se pudo confirmar ningún porcentaje). Sobre los banquetes chinos también se señala que dividir a partes iguales es injusto por el gran consumo de alcohol y tabaco. Es una preocupación que cruza fronteras.' },
      ],
      faq: [
        { q: '¿Cómo trato a quienes solo toman bebidas sin alcohol?', a: 'En un menú con bebida libre hay ejemplos de hacer algo más barato a quien solo toma bebidas sin alcohol. El organizador decide la diferencia y la escribe en la invitación.' },
        { q: '¿Y si el organizador es quien más bebe?', a: 'Piensa en el descuento del organizador por separado de las diferencias en lo que bebió cada uno. Escribir ambas cosas en la invitación facilita aceptarlo.' },
        { q: '¿Quien no bebe paga lo mismo con barra libre?', a: 'Muchos restaurantes cobran el plan a todo el grupo, así que a menudo acaba siendo igual. Si te preocupa, los demás pueden cubrir un poco cada uno la parte de quien no bebe.' },
      ],
      sources: ['Mynavi News (7 de noviembre de 2026; en japonés)', 'pring: encuesta sobre el pago en las cenas de empresa (2018; en japonés)', 'eChineseLearning: cuándo pagar a medias (AA)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Cuenta las bebidas en «alcohol puro»: 500 ml de cerveza son unos 20 g, ¿y una lata de chuhai?',
      description: 'Una bebida no siempre es una bebida. El Ministerio de Sanidad, Trabajo y Bienestar de Japón cuenta el alcohol en gramos de alcohol puro. Mira la fórmula y ejemplos con cerveza, chuhai y sake.',
      lead: 'El gobierno no cuenta las bebidas por vasos, sino en gramos de alcohol puro. Estas son las cuentas poco conocidas.',
      sections: [
        { h: '¿Qué es el «alcohol puro»?', p: [
          'La guía del Ministerio de Sanidad, Trabajo y Bienestar sobre beber cuidando la salud dice que es importante fijarse en la cantidad de alcohol puro de una bebida y decidir tu propio límite.',
          'La fórmula es: volumen (ml) × grado alcohólico (%) ÷ 100 × 0,8. El 0,8 es la densidad del alcohol.',
        ] },
        { h: 'Vamos a calcular', p: [
          '500 ml de cerveza al 5 % son 500 × 5 ÷ 100 × 0,8 = 20 g. La guía da la misma cifra como ejemplo.',
          'Con la misma fórmula, una lata de 350 ml de chuhai al 7 % son unos 19,6 g, una lata de 500 ml al 7 % son 28 g y un go (180 ml) de sake al 15 % son unos 21,6 g. Son valores calculados con la fórmula; el grado varía según el producto, así que mira la etiqueta.',
        ] },
        { h: 'La guía del Ministerio', p: [
          'La guía dice que una ingesta media diaria de 40 g o más de alcohol puro en los hombres, o de 20 g o más en las mujeres, aumenta el riesgo de enfermedades relacionadas con el estilo de vida.',
          'No es una línea de «hasta aquí es seguro» y no indica la tolerancia personal de nadie. Los efectos dependen de la edad, el sexo y la constitución.',
        ] },
        { h: 'Qué debe tener en cuenta quien organiza', p: [
          'El plan básico nacional de Japón pide que no se insista en beber a quienes no suelen beber.',
          'El acoso con el alcohol puede darse aunque la persona no lo pretendiera, y obligar a beber ha provocado intoxicaciones etílicas agudas e incluso muertes. Preguntar primero por las bebidas sin alcohol ayuda a que quienes no beben estén tranquilos, y eso forma parte del trabajo del organizador.',
        ] },
        { h: 'Tabla rápida: ¿cuántos gramos tiene una bebida?', p: [
          'Con tamaños y graduaciones supuestos y la fórmula «ml × graduación × 0,8»: una caña mediana (350 ml, 5 %) son 14,0 g; un highball o un sour de limón (350 ml, 7 %), 19,6 g; un go de sake (180 ml, 15 %), 21,6 g; una copa de vino (120 ml, 12 %), 11,5 g.',
          'Los tamaños y la graduación cambian según el bar, así que son cifras orientativas. Aun así, entre una cerveza y un sour hay 1,4 veces de diferencia.'
        ] },
        { h: '¿Con qué vaso se llega a 20 g?', p: [
          'Tomando 20 g como referencia, son unas 1,4 cañas medianas, más o menos 1 highball o sour, y con el sake se supera en un solo go.',
          'Tres o cuatro bebidas en un plan de barra libre de 2 horas suman unos 40 g, beba lo que beba. Ayuda que el organizador haga fácil pedir refrescos.'
        ] },
      ],
      tips: [
        { h: '«Una bebida» puede contener 1,4 veces más', p: 'Con los mismos 500 ml, la cerveza al 5 % son 20 g y el chuhai al 7 % son 28 g. Como 28 ÷ 20 = 1,4, es 1,4 veces más alcohol. En una cena con bebida libre, fijarse en el grado y no en el número de vasos ayuda a no pasarse.' },
        { h: 'El «0,8» tiene que ver con el peso', p: 'El 0,8 de la fórmula es la densidad del alcohol (su peso comparado con el mismo volumen de agua). Los gramos miden el peso del alcohol, que es una cuenta distinta de los mililitros que bebes.' },
      ],
      faq: [
        { q: '¿Cómo se calcula el alcohol puro?', a: 'Volumen (ml) × grado (%) ÷ 100 × 0,8. Por ejemplo, 500 ml de cerveza al 5 % son 20 g.' },
        { q: '¿Son 40 g para hombres y 20 g para mujeres cantidades seguras?', a: 'No. Son las medias diarias a partir de las cuales se dice que aumenta el riesgo de enfermedades relacionadas con el estilo de vida. No son una cantidad segura ni una tolerancia personal.' },
        { q: '¿Qué hago cuando alguien en la cena no bebe?', a: 'No le insistas en que beba y asegúrate de que haya bebidas sin alcohol. Los efectos dependen de la constitución, así que nunca obligues a nadie.' },
        { q: '¿Cuánto alcohol puro tiene un highball?', a: 'Con 350 ml y 7 %, unos 19,6 g. Cambia según el tamaño del vaso y la graduación, así que tómalo como referencia.' },
      ],
      sources: ['Ministerio de Sanidad, Trabajo y Bienestar: guía para beber cuidando la salud (en japonés)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Cómo repartir lo que no se divide exactamente: el método D’Hondt de las elecciones aplicado a premios',
      description: 'Repartir premios o dinero en proporción al tamaño de los grupos casi nunca sale exacto. Probamos los métodos D’Hondt y del resto mayor, que se usan para repartir escaños en las elecciones.',
      lead: 'Quieres dar 10 premios de un bingo a tres departamentos de distinto tamaño. La forma de repartir los escaños en unas elecciones puede ayudar.',
      sections: [
        { h: 'Las elecciones también tienen el problema de «no sale exacto»', p: [
          'En la representación proporcional, los escaños se dan según los votos, pero las cifras casi nunca salen exactas. Por eso se usa un método de cálculo fijo.',
          'La Cámara de Representantes y la Cámara de Consejeros de Japón usan el método D’Hondt para los escaños proporcionales.',
        ] },
        { h: 'Cómo funciona D’Hondt', p: [
          'Divide el número de cada grupo entre 1, 2, 3 y así sucesivamente, y reparte los escaños a los resultados (cocientes) más grandes hasta agotarlos.',
          'En un ejemplo electoral, repartir 6 escaños entre cuatro partidos con 10.000, 4.500, 3.000 y 1.000 votos da 4, 1, 1 y 0 escaños.',
        ] },
        { h: 'Repartir 10 premios', p: [
          'Digamos que el departamento A tiene 12 personas, el B 7 y el C 3 (22 en total), y hay 10 premios. Con D’Hondt, A recibe 6, B recibe 3 y C recibe 1.',
          'Con el método del resto mayor, se divide por el número de personas por premio (22 ÷ 10 = 2,2), se reparten los números enteros y el resto se da a los restos mayores. En este ejemplo también da 6 a A, 3 a B y 1 a C.',
        ] },
        { h: 'El método puede cambiar el resultado', p: [
          'El método del resto mayor es conocido por un efecto extraño: aumentar el total puede hacer que baje la parte de un grupo (la «paradoja de Alabama»).',
          'Decidan y anuncien el método antes de repartir y no habrá discusiones después.',
        ] },
        { h: 'Nuestras cuentas: 5 premios para equipos de 6, 3 y 1', p: [
          'Con el método D\'Hondt, el equipo de 6 se lleva 4, el de 3 se lleva 1 y el de 1 se queda con 0. Con el de restos mayores queda 3, 2 y 0. Con las mismas personas, lo que recibe el equipo del medio cambia según el método.',
          'D\'Hondt favorece un poco a los equipos grandes. Acordar el método antes evita quejas con el resultado.'
        ] },
        { h: 'Nuestras cuentas: repartir ¥900 sobrantes entre 3 departamentos', p: [
          'Para departamentos de 12, 7 y 3 personas, repartimos nueve monedas de ¥100 según el número de personas. Tanto D\'Hondt como restos mayores dan ¥500, ¥300 y ¥100.',
          'Repartir así, por proporción, convence más a los departamentos pequeños que un vago «lo que sobre, para la segunda ronda del equipo grande».'
        ] },
      ],
      tips: [
        { h: 'D’Hondt lleva el nombre de un estudioso belga', p: 'El método lleva el nombre del jurista belga Victor D’Hondt. Se dice que lo propuso en 1899 y que se usó en las elecciones a la cámara baja de Bélgica al año siguiente.' },
        { h: 'También sirve para el dinero que sobra', p: 'Cuando unos pocos organizadores se reparten el excedente de redondear hacia arriba a ¥100, sirve la misma idea. Trata la parte de carga de cada persona como «votos» y tendrás una forma fundamentada de repartir.' },
      ],
      faq: [
        { q: '¿Qué es el método D’Hondt?', a: 'Se divide el número de cada grupo entre 1, 2, 3… y se reparte a los resultados más grandes. Se usa en las elecciones de representación proporcional de Japón.' },
        { q: '¿En qué se diferencia del método del resto mayor?', a: 'El del resto mayor divide por una cuota estándar, reparte los números enteros y da lo que queda a los restos más grandes. Los resultados pueden coincidir o no.' },
        { q: '¿Qué se hace cuando la cuenta no sale exacta?', a: 'Lo normal es redondear a ¥100 o similar y decidir para qué es lo que sobra. Si eso se reparte entre varios grupos, sirven D\'Hondt y métodos parecidos.' },
      ],
      sources: ['Comisión Electoral de la Prefectura de Shimane: reparto de escaños por el método D’Hondt (en japonés)', 'Seijiyama: el método D’Hondt para los escaños proporcionales (en japonés)', 'All About: cómo se reparten los escaños proporcionales (en japonés)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Cómo saber si tu cuota es demasiado alta: múltiplos del precio base, cifras de encuestas y qué escribir en la invitación',
      description: 'Una forma de comprobar si una cuota es demasiado alta preguntando «¿cuántas veces el precio base es?», con ejemplos. También una encuesta sobre cenas de empresa y qué poner en tu invitación.',
      lead: 'Cuando el organizador añade un excedente o un descuento, lo que paga el resto sube un poco. Aquí tienes una forma de comprobar con números si te has pasado.',
      sections: [
        { h: 'Juzga lo «demasiado alto» por la relación con el precio base', p: [
          'Aquí se llama «precio base» al coste total dividido entre el número total de personas. Mirar cuántas veces el precio base paga cada invitado muestra de un vistazo el tamaño del recargo.',
          'Kanji Warikan muestra un aviso cuando este múltiplo llega a 1,2 o más. Es una orientación que fijamos nosotros, no un estándar legal ni de encuesta.',
        ] },
        { h: 'Ejemplo: ¥30.000, 10 personas, cambiando el excedente', p: [
          'Para ¥30.000 y 10 personas (1 organizador), el precio base es ¥30.000 ÷ 10 = ¥3.000. Si el organizador no paga y el excedente es ¥0, ¥3.000 o ¥6.000, cada invitado paga ¥3.400, ¥3.700 o ¥4.000 (redondeado hacia arriba a ¥100).',
          'Los múltiplos son 3.400 ÷ 3.000 ≈ 1,13, 3.700 ÷ 3.000 ≈ 1,23 y 4.000 ÷ 3.000 ≈ 1,33. Incluso con excedente cero, que el organizador no pague sube lo de los demás a unas 1,13 veces.',
        ] },
        { h: 'Las cifras de encuestas también ayudan', p: [
          'En una encuesta de pring de 2018, la cuota «deseable» media para una cena de empresa fue de ¥2.636 para empleados normales y de ¥16.186 para jefes de departamento o superiores. La encuesta señaló además una gran diferencia con lo que la gente pagaba realmente.',
          'También se informó de que más del 30 % estaba descontento con el pago en las cenas de empresa. Sin embargo, la encuesta tiene unos ocho años y varía según el tipo de cena. No es el precio actual, así que tómala como una referencia más.',
        ] },
        { h: 'Escribe el desglose en la invitación', p: [
          'Si solo se oye el importe, parece caro. Añadir una línea sobre el descuento del organizador o sobre para qué se usará el excedente hace que la gente lo acepte mejor.',
          'El «mensaje para los participantes» de Kanji Warikan (versión japonesa) escribe automáticamente el descuento del organizador, la unidad de redondeo y cuánto más que el coste se recauda.',
        ] },
        { h: 'Nuestras cuentas: el máximo beneficio sin pasar de 1,2×', p: [
          'Con 1 organizador y sin descuento, buscamos el mayor beneficio que deja a los demás en 1,2 veces el importe base o menos: ¥6.000 para ¥30.000 y 10 personas, ¥4.000 para ¥20.000 y 5, ¥10.000 para ¥50.000 y 10, y ¥20.000 para ¥100.000 y 20.',
          'Siempre salió exactamente el 20 % del coste. «Beneficio del organizador hasta el 20 % del coste» es una regla práctica muy útil para fijar la cuota.'
        ] },
        { h: 'Cómo escribirlo para que nadie diga «nos cobraste de más»', p: [
          'Añade el desglose entre paréntesis: «Cuota ¥3.300 (restaurante ¥30.000 + ¥3.000 por el trabajo del organizador, entre 10)».',
          'Decirlo desde el principio es mucho más cómodo para todos que descubrir después lo que sobró.'
        ] },
      ],
      tips: [
        { h: 'El mismo excedente pesa más con menos gente', p: 'Repartir un excedente de ¥3.000 entre 9 invitados son unos ¥333 cada uno, pero entre 4 son ¥750. En las fiestas pequeñas el mismo excedente da un múltiplo mayor, así que mira primero el múltiplo.' },
        { h: 'El múltiplo es una señal de «atención», no una prohibición', p: 'Pasar de 1,2 veces no significa que no se pueda hacer. Si explicaste el motivo de antemano y todos están de acuerdo, no pasa nada. Lo que importa es explicarlo antes de cobrar.' },
      ],
      faq: [
        { q: '¿Hasta qué múltiplo es aceptable?', a: 'No hay un estándar fijo. Kanji Warikan muestra un aviso a partir de 1,2, pero es solo una orientación. Lo que importa es explicar el motivo de antemano.' },
        { q: '¿Qué es el precio base?', a: 'El coste total dividido entre el número total de personas. Kanji Warikan lo redondea hacia arriba a una unidad como ¥100 y lo usa para calcular el múltiplo.' },
        { q: '¿Cuánto excedente es normal?', a: 'No hay una cifra establecida. Calcula primero con excedente ¥0 y luego mira cuántas veces el precio base supone el recargo.' },
        { q: '¿Cuánto puede cobrar el organizador por su trabajo?', a: 'No hay regla. En los cálculos de esta web, para que los demás no pasen de 1,2 veces el importe base, el beneficio tiene como tope el 20 % del coste.' },
      ],
      sources: ['Informe de la encuesta sobre cenas de empresa (pring, 2018, vía @Press; en japonés)'],
    },
  ],
};
