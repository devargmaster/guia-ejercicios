// Datos de los ejercicios. Cada uno tiene su texto y las poses que dibuja la
// figura (ver figura.js). Para usar una foto o GIF propio en vez del dibujo,
// agregá `imagen: 'img/archivo.jpg'` al ejercicio.

export const CATEGORIAS = ['Piernas', 'Pecho', 'Espalda', 'Hombros', 'Brazos', 'Core', 'Cardio', 'Movilidad'];

// Poses base reutilizables
const PIE = { hip: [100, 112], torso: 180, head: 0, armN: { a: [4, 6] }, armF: { a: [-4, -2] }, legN: { to: [103, 178] }, legF: { to: [97, 178] } };
const FRENTE = { hip: [100, 112], torso: 180, head: 0, armN: { a: [10, 8] }, legN: { to: [108, 178] } };
const MANOS_PISO = { armN: { to: [124, 178], bend: -1 }, armF: { to: [120, 178], bend: -1 } };
const TABLA_ARRIBA = { hip: [78.5, 149], torso: 110.5, head: 0, ...MANOS_PISO, legN: { to: [14, 173] }, legF: { to: [16, 173] } };
const BOCA_ARRIBA = { hip: [100, 174], torso: -90, head: 0, armN: { a: [90, 90] }, armF: { a: [90, 90] } };

export const EJERCICIOS = [
  {
    id: 'sentadilla', nombre: 'Sentadilla', categoria: 'Piernas',
    musculos: 'Cuádriceps, glúteos, isquiotibiales', equipo: 'Sin equipo', nivel: 'Principiante', dosis: '3 × 12–15',
    pasos: [
      'Parate con los pies al ancho de los hombros y las puntas apenas hacia afuera.',
      'Llevá la cadera hacia atrás y abajo, como si te sentaras en una silla, y estirá los brazos al frente.',
      'Bajá hasta que los muslos queden paralelos al piso, con el pecho arriba y la espalda neutra.',
      'Empujá el piso con todo el pie para volver a subir.',
    ],
    errores: ['Rodillas que se van hacia adentro.', 'Talones que se despegan del piso.', 'Espalda redondeada al bajar.'],
    respiracion: 'Inhalá al bajar, exhalá al subir.',
    foco: ['piernas'],
    poses: [
      { ...PIE },
      { ...PIE, hip: [76, 148], torso: 140, head: 25, armN: { a: [90, 90] }, armF: { a: [86, 86] } },
    ],
  },
  {
    id: 'zancada', nombre: 'Zancada (estocada)', categoria: 'Piernas',
    musculos: 'Cuádriceps, glúteos', equipo: 'Sin equipo', nivel: 'Principiante', dosis: '3 × 10 por pierna',
    pasos: [
      'Parate derecho y dá un paso largo hacia adelante.',
      'Bajá doblando las dos rodillas hasta que la de atrás casi toque el piso.',
      'La rodilla de adelante queda encima del tobillo y el torso, derecho.',
      'Empujá con el talón de adelante para subir. Cambiá de pierna.',
    ],
    errores: ['Torso inclinado hacia adelante.', 'Paso muy corto: la rodilla de adelante se pasa de la punta del pie.', 'Rodilla de adelante que se va hacia adentro.'],
    respiracion: 'Inhalá al bajar, exhalá al subir.',
    foco: ['piernas'],
    poses: [
      { hip: [97, 118], torso: 180, head: 0, armN: { a: [2, 4] }, armF: { a: [-2, 0] }, legN: { to: [126, 178] }, legF: { to: [66, 173] } },
      { hip: [96, 144], torso: 180, head: 0, armN: { a: [2, 4] }, armF: { a: [-2, 0] }, legN: { to: [126, 178] }, legF: { to: [66, 173] } },
    ],
  },
  {
    id: 'puente-gluteos', nombre: 'Puente de glúteos', categoria: 'Piernas',
    musculos: 'Glúteos, isquiotibiales, zona lumbar', equipo: 'Colchoneta', nivel: 'Principiante', dosis: '3 × 15',
    pasos: [
      'Acostate boca arriba con las rodillas dobladas y los pies apoyados cerca de la cola.',
      'Dejá los brazos a los costados con las palmas contra el piso.',
      'Apretá los glúteos y subí la cadera hasta formar una línea de hombros a rodillas.',
      'Sostené 1–2 segundos arriba y bajá despacio.',
    ],
    errores: ['Arquear la zona lumbar en vez de usar los glúteos.', 'Empujar con la punta de los pies: tienen que trabajar los talones.', 'Bajar de golpe.'],
    respiracion: 'Exhalá al subir, inhalá al bajar.',
    foco: ['piernas'], props: [{ t: 'colchoneta' }],
    poses: [
      { ...BOCA_ARRIBA, legN: { to: [118, 178] }, legF: { to: [114, 178] } },
      { ...BOCA_ARRIBA, hip: [100, 148], torso: -57.2, head: -32.8, legN: { to: [118, 178] }, legF: { to: [114, 178] } },
    ],
  },
  {
    id: 'flexiones', nombre: 'Flexiones de brazos', categoria: 'Pecho',
    musculos: 'Pectorales, tríceps, hombros, core', equipo: 'Sin equipo', nivel: 'Intermedio', dosis: '3 × 8–12',
    pasos: [
      'Apoyá las manos un poco más abiertas que los hombros y estirá las piernas atrás, en puntas de pie.',
      'Formá una línea recta de la cabeza a los talones, con el abdomen firme.',
      'Bajá el pecho doblando los codos a unos 45° del cuerpo.',
      'Empujá el piso hasta estirar los brazos de nuevo.',
    ],
    errores: ['Cadera caída o demasiado alta.', 'Codos abiertos a 90°: cargan el hombro.', 'Bajar solo la cabeza en vez del pecho.'],
    respiracion: 'Inhalá al bajar, exhalá al empujar.',
    variante: 'Si cuesta, apoyá las rodillas en el piso.',
    foco: ['brazos', 'torso'],
    poses: [
      { ...TABLA_ARRIBA },
      { ...TABLA_ARRIBA, hip: [81.6, 165.4], torso: 96.5 },
    ],
  },
  {
    id: 'plancha', nombre: 'Plancha', categoria: 'Core',
    musculos: 'Abdomen, zona media, hombros', equipo: 'Colchoneta', nivel: 'Principiante', dosis: '3 × 30 s', tiempo: 30,
    pasos: [
      'Apoyá los antebrazos en el piso con los codos justo debajo de los hombros.',
      'Estirá las piernas hacia atrás y apoyá las puntas de los pies.',
      'Formá una línea recta de la cabeza a los talones.',
      'Apretá abdomen y glúteos y sostené la posición.',
    ],
    errores: ['Cadera caída: carga la zona lumbar.', 'Cola muy arriba.', 'Contener la respiración.'],
    respiracion: 'Respirá corto y parejo, sin soltar el abdomen.',
    foco: ['torso'], props: [{ t: 'colchoneta' }], tempo: 1600, pausa: 200,
    poses: [
      { hip: [80.9, 160.7], torso: 100.4, head: 0, armN: { a: [0, 90] }, armF: { a: [-3, 88] }, legN: { to: [14, 173] }, legF: { to: [16, 173] } },
      { hip: [80.9, 162], torso: 99.6, head: 0, armN: { a: [0, 90] }, armF: { a: [-3, 88] }, legN: { to: [14, 173] }, legF: { to: [16, 173] } },
    ],
  },
  {
    id: 'crunch', nombre: 'Abdominales (crunch)', categoria: 'Core',
    musculos: 'Recto abdominal', equipo: 'Colchoneta', nivel: 'Principiante', dosis: '3 × 15',
    pasos: [
      'Acostate boca arriba con las rodillas dobladas y los pies apoyados.',
      'Estirá los brazos hacia las rodillas.',
      'Despegá los omóplatos del piso enrollando el tronco, con el mentón un poco hacia el pecho.',
      'Bajá controlado, sin apoyar del todo la cabeza.',
    ],
    errores: ['Tirar del cuello con las manos.', 'Subir con impulso.', 'Despegar la zona lumbar del piso.'],
    respiracion: 'Exhalá al subir, inhalá al bajar.',
    foco: ['torso'], props: [{ t: 'colchoneta' }],
    poses: [
      { ...BOCA_ARRIBA, hip: [110, 174], legN: { to: [140, 178] }, legF: { to: [136, 178] } },
      { ...BOCA_ARRIBA, hip: [110, 174], torso: -118, head: -17, armN: { a: [100, 100] }, armF: { a: [98, 98] }, legN: { to: [140, 178] }, legF: { to: [136, 178] } },
    ],
  },
  {
    id: 'elevacion-piernas', nombre: 'Elevación de piernas', categoria: 'Core',
    musculos: 'Abdomen bajo, flexores de cadera', equipo: 'Colchoneta', nivel: 'Intermedio', dosis: '3 × 12',
    pasos: [
      'Acostate boca arriba con las piernas estiradas y los brazos a los costados.',
      'Pegá la zona lumbar al piso.',
      'Subí las piernas juntas hasta que queden verticales.',
      'Bajalas despacio; para hacerlo más difícil, frená antes de tocar el piso.',
    ],
    errores: ['Despegar la zona lumbar.', 'Bajar de golpe.', 'Doblar mucho las rodillas.'],
    respiracion: 'Exhalá al subir, inhalá al bajar.',
    foco: ['torso', 'piernas'], props: [{ t: 'colchoneta' }],
    poses: [
      { ...BOCA_ARRIBA, legN: { a: [90, 90] }, legF: { a: [90, 90] } },
      { ...BOCA_ARRIBA, legN: { a: [175, 175] }, legF: { a: [172, 172] } },
    ],
  },
  {
    id: 'escaladores', nombre: 'Escaladores', categoria: 'Cardio',
    musculos: 'Core, hombros, piernas', equipo: 'Sin equipo', nivel: 'Intermedio', dosis: '3 × 30 s', tiempo: 30,
    pasos: [
      'Empezá en posición de flexión, con los brazos estirados.',
      'Llevá una rodilla hacia el pecho.',
      'Volvé a estirarla mientras traés la otra, alternando rápido.',
      'Mantené la cadera baja y los hombros encima de las manos.',
    ],
    errores: ['Cadera que sube y baja.', 'Hombros por detrás de las manos.', 'Apoyar todo el peso en el pie de adelante.'],
    respiracion: 'Respirá rápido pero constante; no la contengas.',
    foco: ['piernas', 'torso'], tempo: 420, pausa: 60,
    poses: [
      { ...TABLA_ARRIBA, legN: { to: [14, 173] }, legF: { to: [86, 170] } },
      { ...TABLA_ARRIBA, legN: { to: [86, 170] }, legF: { to: [14, 173] } },
    ],
  },
  {
    id: 'saltos-tijera', nombre: 'Saltos de tijera', categoria: 'Cardio',
    musculos: 'Cuerpo completo', equipo: 'Sin equipo', nivel: 'Principiante', dosis: '3 × 30 s', tiempo: 30,
    pasos: [
      'Parate con los pies juntos y los brazos a los costados.',
      'Saltá abriendo las piernas y subiendo los brazos por encima de la cabeza.',
      'Volvé a saltar cerrando las piernas y bajando los brazos.',
      'Caé suave, sobre la parte delantera del pie.',
    ],
    errores: ['Caer con las piernas rígidas.', 'Subir los brazos solo hasta la mitad.', 'Rodillas hacia adentro al caer.'],
    respiracion: 'Respirá de forma rítmica, al compás del salto.',
    vista: 'frente', sym: true, foco: ['piernas', 'brazos'], tempo: 450, pausa: 80,
    poses: [
      { ...FRENTE, armN: { a: [14, 8] }, legN: { to: [106, 178] } },
      { ...FRENTE, hip: [100, 108], armN: { a: [160, 172] }, legN: { to: [128, 176] } },
    ],
  },
  {
    id: 'elevaciones-laterales', nombre: 'Elevaciones laterales', categoria: 'Hombros',
    musculos: 'Deltoides (parte media)', equipo: 'Mancuernas', nivel: 'Principiante', dosis: '3 × 12',
    pasos: [
      'Parate con una mancuerna en cada mano y los brazos a los costados.',
      'Con los codos apenas doblados, subí los brazos hacia los lados.',
      'Pará cuando lleguen a la altura de los hombros.',
      'Bajá despacio, en unos 2–3 segundos.',
    ],
    errores: ['Usar impulso del cuerpo.', 'Subir los hombros hacia las orejas.', 'Usar demasiado peso.'],
    respiracion: 'Exhalá al subir, inhalá al bajar.',
    vista: 'frente', sym: true, foco: ['brazos'], props: [{ t: 'mancuernas' }],
    poses: [
      { ...FRENTE, armN: { a: [10, 8] } },
      { ...FRENTE, armN: { a: [84, 92] } },
    ],
  },
  {
    id: 'press-militar', nombre: 'Press militar con mancuernas', categoria: 'Hombros',
    musculos: 'Deltoides, tríceps', equipo: 'Mancuernas', nivel: 'Intermedio', dosis: '3 × 10',
    pasos: [
      'Parate o sentate con la espalda derecha y las mancuernas a la altura de los hombros.',
      'Palmas hacia adelante y codos debajo de las muñecas.',
      'Empujá hacia arriba hasta casi estirar los brazos.',
      'Bajá controlado hasta la altura de las orejas.',
    ],
    errores: ['Arquear la espalda baja.', 'Trabar los codos de golpe arriba.', 'Bajar poco.'],
    respiracion: 'Exhalá al empujar, inhalá al bajar.',
    vista: 'frente', sym: true, foco: ['brazos'], props: [{ t: 'mancuernas' }],
    poses: [
      { ...FRENTE, armN: { a: [70, 178] } },
      { ...FRENTE, armN: { a: [160, 178] } },
    ],
  },
  {
    id: 'curl-biceps', nombre: 'Curl de bíceps', categoria: 'Brazos',
    musculos: 'Bíceps', equipo: 'Mancuernas', nivel: 'Principiante', dosis: '3 × 12',
    pasos: [
      'Parate con una mancuerna en cada mano y las palmas hacia adelante.',
      'Pegá los codos a los costados del cuerpo.',
      'Doblá los codos y subí las mancuernas hacia los hombros.',
      'Bajá despacio hasta estirar los brazos.',
    ],
    errores: ['Balancear el cuerpo.', 'Codos que se van hacia adelante.', 'Bajar solo hasta la mitad.'],
    respiracion: 'Exhalá al subir, inhalá al bajar.',
    foco: ['brazos'], props: [{ t: 'mancuernas' }],
    poses: [
      { ...PIE, armN: { a: [2, 4] }, armF: { a: [-2, 2] } },
      { ...PIE, armN: { a: [4, 160] }, armF: { a: [0, 156] } },
    ],
  },
  {
    id: 'fondos-banco', nombre: 'Fondos en banco', categoria: 'Brazos',
    musculos: 'Tríceps, hombros, pecho', equipo: 'Banco o silla', nivel: 'Intermedio', dosis: '3 × 10',
    pasos: [
      'Sentate en el borde de un banco y apoyá las manos al lado de la cola.',
      'Llevá la cadera hacia adelante, fuera del banco, con las piernas estiradas.',
      'Doblá los codos hacia atrás y bajá hasta que formen unos 90°.',
      'Empujá con las palmas para subir.',
    ],
    errores: ['Abrir los codos hacia los costados.', 'Bajar demasiado: molesta en el hombro.', 'Alejar la cadera del banco.'],
    respiracion: 'Inhalá al bajar, exhalá al subir.',
    variante: 'Más fácil: con las rodillas dobladas y los pies cerca.',
    foco: ['brazos'], props: [{ t: 'banco', x1: 24, x2: 80, y: 136 }],
    poses: [
      { hip: [84, 134], torso: 180, head: 0, armN: { to: [79, 134], bend: -1 }, armF: { to: [75, 134], bend: -1 }, legN: { to: [136, 178] }, legF: { to: [132, 178] } },
      { hip: [86, 166], torso: 180, head: 0, armN: { to: [79, 134], bend: -1 }, armF: { to: [75, 134], bend: -1 }, legN: { to: [136, 178] }, legF: { to: [132, 178] } },
    ],
  },
  {
    id: 'remo-mancuernas', nombre: 'Remo con mancuernas', categoria: 'Espalda',
    musculos: 'Dorsales, romboides, bíceps', equipo: 'Mancuernas', nivel: 'Intermedio', dosis: '3 × 12',
    pasos: [
      'Con las rodillas apenas dobladas, inclinate hacia adelante desde la cadera con la espalda recta.',
      'Dejá colgar las mancuernas debajo de los hombros.',
      'Tirá llevando los codos hacia atrás, cerca del cuerpo.',
      'Apretá los omóplatos arriba y bajá controlado.',
    ],
    errores: ['Redondear la espalda.', 'Tirar con los brazos en vez de con la espalda.', 'Levantar el torso en cada repetición.'],
    respiracion: 'Exhalá al tirar, inhalá al bajar.',
    foco: ['torso', 'brazos'], props: [{ t: 'mancuernas' }],
    poses: [
      { hip: [88, 118], torso: 115, head: 20, armN: { a: [0, 0] }, armF: { a: [-3, -3] }, legN: { to: [100, 178] }, legF: { to: [96, 178] } },
      { hip: [88, 118], torso: 115, head: 20, armN: { a: [-88, -5] }, armF: { a: [-85, -8] }, legN: { to: [100, 178] }, legF: { to: [96, 178] } },
    ],
  },
  {
    id: 'dominadas', nombre: 'Dominadas', categoria: 'Espalda',
    musculos: 'Dorsales, bíceps, antebrazos', equipo: 'Barra', nivel: 'Avanzado', dosis: '3 × 5–8',
    pasos: [
      'Colgate de la barra con las manos un poco más abiertas que los hombros.',
      'Bajá los hombros, alejándolos de las orejas, antes de tirar.',
      'Subí llevando el pecho hacia la barra hasta pasar el mentón.',
      'Bajá controlado hasta estirar los brazos.',
    ],
    errores: ['Balancearse para subir.', 'Subir solo hasta la mitad.', 'Soltarse de golpe al bajar.'],
    respiracion: 'Exhalá al subir, inhalá al bajar.',
    variante: 'Más fácil: con una banda elástica, o saltando y bajando lento.',
    foco: ['torso', 'brazos'], props: [{ t: 'barra', y: 24, x1: 46, x2: 154 }],
    poses: [
      { hip: [100, 121], torso: 180, head: 0, armN: { to: [103, 24], bend: -1 }, armF: { to: [97, 24], bend: -1 }, legN: { to: [84, 172] }, legF: { to: [80, 170] } },
      { hip: [100, 86], torso: 180, head: 0, armN: { to: [103, 24], bend: -1 }, armF: { to: [97, 24], bend: -1 }, legN: { to: [84, 137] }, legF: { to: [80, 135] } },
    ],
  },
  {
    id: 'peso-muerto-rumano', nombre: 'Peso muerto rumano', categoria: 'Piernas',
    musculos: 'Isquiotibiales, glúteos, zona lumbar', equipo: 'Mancuernas', nivel: 'Intermedio', dosis: '3 × 10',
    pasos: [
      'Parate con las mancuernas delante de los muslos.',
      'Con las rodillas apenas dobladas, llevá la cadera hacia atrás.',
      'Bajá las mancuernas pegadas a las piernas, con la espalda recta, hasta sentir el estiramiento detrás del muslo.',
      'Volvé empujando la cadera hacia adelante.',
    ],
    errores: ['Redondear la espalda.', 'Doblar mucho las rodillas: se vuelve una sentadilla.', 'Alejar las mancuernas del cuerpo.'],
    respiracion: 'Inhalá al bajar, exhalá al subir.',
    foco: ['piernas'], props: [{ t: 'mancuernas' }],
    poses: [
      { ...PIE, armN: { a: [2, 2] }, armF: { a: [-2, -2] } },
      { ...PIE, hip: [82, 116], torso: 104, head: 30, armN: { a: [0, 0] }, armF: { a: [-2, -2] } },
    ],
  },
  {
    id: 'superman', nombre: 'Superman', categoria: 'Espalda',
    musculos: 'Zona lumbar, glúteos', equipo: 'Colchoneta', nivel: 'Principiante', dosis: '3 × 12',
    pasos: [
      'Acostate boca abajo con los brazos estirados hacia adelante.',
      'Subí al mismo tiempo brazos, pecho y piernas unos centímetros.',
      'Sostené 2 segundos mirando al piso.',
      'Bajá despacio.',
    ],
    errores: ['Levantar la cabeza mirando al frente.', 'Subir de golpe.', 'Doblar las rodillas.'],
    respiracion: 'Exhalá al subir, inhalá al bajar.',
    foco: ['torso'], props: [{ t: 'colchoneta' }],
    poses: [
      { hip: [84, 174], torso: 90, head: 0, armN: { a: [90, 90] }, armF: { a: [90, 90] }, legN: { a: [-90, -90] }, legF: { a: [-90, -90] }, feet: -90 },
      { hip: [84, 174], torso: 100, head: -5, armN: { a: [108, 108] }, armF: { a: [106, 106] }, legN: { a: [-102, -102] }, legF: { a: [-100, -100] }, feet: -105 },
    ],
  },
  {
    id: 'elevacion-talones', nombre: 'Elevación de talones', categoria: 'Piernas',
    musculos: 'Pantorrillas (gemelos y sóleo)', equipo: 'Sin equipo', nivel: 'Principiante', dosis: '3 × 15–20',
    pasos: [
      'Parate con los pies al ancho de la cadera; podés apoyar una mano en la pared.',
      'Subí lo más alto que puedas sobre la punta de los pies.',
      'Sostené un segundo arriba.',
      'Bajá despacio hasta apoyar los talones.',
    ],
    errores: ['Hacerlo rápido y con rebote.', 'Dejar que los tobillos se vayan hacia afuera.'],
    respiracion: 'Exhalá al subir, inhalá al bajar.',
    foco: ['piernas'],
    poses: [
      { ...PIE, feet: 90 },
      { ...PIE, hip: [100, 105], legN: { to: [103, 171] }, legF: { to: [97, 171] }, feet: 40 },
    ],
  },
  {
    id: 'sentadilla-pared', nombre: 'Sentadilla en pared', categoria: 'Piernas',
    musculos: 'Cuádriceps, glúteos', equipo: 'Pared', nivel: 'Principiante', dosis: '3 × 30–45 s', tiempo: 30,
    pasos: [
      'Apoyá la espalda en la pared con los pies unos 50 cm hacia adelante.',
      'Bajá deslizando la espalda hasta que las rodillas formen 90°.',
      'Las rodillas quedan encima de los tobillos.',
      'Sostené la posición con la espalda pegada a la pared.',
    ],
    errores: ['Rodillas más adelante que las puntas de los pies.', 'Despegar la espalda de la pared.', 'Apoyar las manos en las piernas para aliviar.'],
    respiracion: 'Respirá lento y constante.',
    foco: ['piernas'], props: [{ t: 'pared', x: 66 }], tempo: 1600, pausa: 200,
    poses: [
      { hip: [74, 141], torso: 180, head: 0, armN: { a: [2, 4] }, armF: { a: [-2, 0] }, legN: { to: [106, 178] }, legF: { to: [102, 178] } },
      { hip: [74, 143], torso: 180, head: 0, armN: { a: [2, 4] }, armF: { a: [-2, 0] }, legN: { to: [106, 178] }, legF: { to: [102, 178] } },
    ],
  },
  {
    id: 'estiramiento-cuadriceps', nombre: 'Estiramiento de cuádriceps', categoria: 'Movilidad',
    musculos: 'Cuádriceps', equipo: 'Sin equipo', nivel: 'Principiante', dosis: '30 s por pierna', tiempo: 30,
    pasos: [
      'Parate derecho; si hace falta, apoyá una mano en la pared.',
      'Doblá una rodilla y agarrá el empeine con la mano del mismo lado.',
      'Llevá el talón hacia la cola, con las rodillas juntas.',
      'Sostené sin rebotar y cambiá de pierna.',
    ],
    errores: ['Arquear la espalda.', 'Separar la rodilla hacia afuera.', 'Rebotar.'],
    respiracion: 'Respirá lento y profundo.',
    foco: ['piernas'], tempo: 1500, pausa: 900,
    poses: [
      { ...PIE, armN: { to: [103, 116] }, legN: { to: [103, 178] } },
      { ...PIE, armN: { to: [89, 114] }, armF: { a: [70, 80] }, legN: { to: [88, 114] } },
    ],
  },
  {
    id: 'estiramiento-isquios', nombre: 'Estiramiento de isquiotibiales', categoria: 'Movilidad',
    musculos: 'Isquiotibiales, pantorrillas', equipo: 'Sin equipo', nivel: 'Principiante', dosis: '30 s', tiempo: 30,
    pasos: [
      'Parate con los pies juntos y las rodillas apenas flojas.',
      'Inclinate hacia adelante desde la cadera.',
      'Llevá las manos hacia los pies hasta sentir el estiramiento.',
      'Sostené y subí despacio, vértebra por vértebra.',
    ],
    errores: ['Rebotar.', 'Trabar las rodillas.', 'Forzar hasta sentir dolor.'],
    respiracion: 'Exhalá al bajar y respirá profundo mientras sostenés.',
    foco: ['piernas'], tempo: 1800, pausa: 900,
    poses: [
      { ...PIE, armN: { to: [102, 170] }, armF: { to: [98, 170] } },
      { ...PIE, hip: [86, 113], torso: 52, head: -8, armN: { to: [112, 176] }, armF: { to: [108, 176] } },
    ],
  },
];
