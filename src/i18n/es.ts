/**
 * Textos visibles en castellano. Es el idioma de referencia: los demás
 * diccionarios deben tener exactamente las mismas claves (lo comprueban
 * TypeScript y tests/unit/i18n.test.ts).
 */
export const es = {
  meta: {
    title: 'Talleres EMAR El Campello · Taller mecánico desde 1982',
    description:
      'Taller mecánico familiar en El Campello (Alicante) desde 1982. Mecánica, electricidad, climatización, neumáticos y Pre-ITV. Pide cita o presupuesto online.',
  },
  nav: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    services: 'Servicios',
    process: 'Cómo trabajamos',
    about: 'Nosotros',
    faq: 'Preguntas',
    contact: 'Contacto',
    book: 'Pedir cita',
    call: 'Llamar',
    language: 'Idioma',
  },
  hero: {
    eyebrow: 'Taller mecánico en El Campello desde 1982',
    title: 'Tu coche, en manos de confianza',
    subtitle:
      'Mecánica, electricidad, climatización, neumáticos y Pre-ITV para todas las marcas. Pide cita online y te la confirmamos por teléfono.',
    primary: 'Pedir cita',
    secondary: 'Pedir presupuesto',
  },
  services: {
    title: 'Nuestros servicios',
    subtitle: 'Todo lo que necesita tu coche, en un solo taller',
    book: 'Pedir cita',
    items: {
      maintenance: {
        title: 'Servicio rápido',
        desc: 'Cambio de aceite, filtros y mantenimiento básico. Servicio rápido y eficiente para tu día a día.',
      },
      mechanics: {
        title: 'Mecánica general',
        desc: 'Reparación y mantenimiento de motor, transmisión, frenos, distribución, embragues y demás sistemas mecánicos.',
      },
      electrical: {
        title: 'Electricidad del automóvil',
        desc: 'Diagnóstico y reparación de sistemas eléctricos, alternadores, baterías y componentes electrónicos.',
      },
      injection: {
        title: 'Inyección y motor',
        desc: 'Especialistas en sistemas de inyección diésel y gasolina, reparación de motores y optimización del rendimiento.',
      },
      airCon: {
        title: 'Climatización',
        desc: 'Mantenimiento, reparación y recarga del aire acondicionado de tu vehículo.',
      },
      preItv: {
        title: 'Pre-ITV',
        desc: 'Revisión completa antes de la ITV para que tu vehículo pase sin problemas. También te llevamos el coche a la ITV.',
      },
      diagnosis: {
        title: 'Diagnosis por ordenador',
        desc: 'Diagnóstico avanzado con equipos de última generación para detectar cualquier avería.',
      },
      tyres: {
        title: 'Neumáticos',
        desc: 'Venta, montaje, equilibrado y reparación de neumáticos. Todas las marcas y medidas.',
      },
      pickup: {
        title: 'Recogida de vehículos',
        desc: 'Recogemos y te devolvemos el coche en tu domicilio o lugar de trabajo, según disponibilidad.',
      },
    },
  },
  status: {
    open: 'Abierto ahora',
    closed: 'Cerrado ahora',
    closesAt: 'Cierra a las {time}',
    opensAt: 'Abre {day} a las {time}',
    today: 'hoy',
    tomorrow: 'mañana',
  },
  trust: {
    items: [
      { title: 'Desde 1982', desc: 'Más de 40 años cuidando coches en El Campello.' },
      { title: 'Taller autorizado AD Parts', desc: 'Recambios de calidad y respaldo de una red nacional.' },
      { title: 'Garantía en cada reparación', desc: 'Como mínimo 3 meses o 2.000 km, piezas y mano de obra.' },
      { title: 'Presupuesto antes de reparar', desc: 'Sabes qué se hace y cuánto cuesta antes de empezar.' },
    ],
  },
  specialties: {
    title: 'Especialidades',
    subtitle: 'Conoce nuestros servicios especializados de automoción',
    items: {
      mechanics: {
        title: 'Mecánica general',
        tagline: 'Reparación integral',
        intro: 'Servicio completo de mecánica general para todo tipo de vehículos.',
        alt: 'Mecánico trabajando en la reparación de un motor',
        points: ['Reparación de motores', 'Sistemas de frenos', 'Transmisión y embrague', 'Suspensión y dirección'],
      },
      electrical: {
        title: 'Electricidad',
        tagline: 'Diagnosis computerizada',
        intro: 'Especialistas en electricidad del automóvil con equipos de diagnóstico avanzado.',
        alt: 'Mecánico revisando componentes con herramienta',
        points: ['Alternadores y motores de arranque', 'Sistemas de carga', 'Reparación de centralitas', 'Instalaciones eléctricas'],
      },
      injection: {
        title: 'Inyección',
        tagline: 'Diagnosis avanzada',
        intro: 'Servicio especializado en sistemas de inyección y diagnosis computerizada.',
        alt: 'Inyectores de un motor diésel',
        points: ['Sistemas de inyección diésel y gasolina', 'Diagnosis computerizada', 'Reparación de inyectores', 'Optimización del motor'],
      },
      airCon: {
        title: 'Climatización',
        tagline: 'Aire acondicionado',
        intro: 'Servicio completo de climatización y aire acondicionado del vehículo.',
        alt: 'Mandos de climatización de un coche',
        points: ['Recarga de gas refrigerante', 'Reparación de compresores', 'Limpieza y desinfección', 'Mantenimiento preventivo'],
      },
      tyres: {
        title: 'Neumáticos',
        tagline: 'Montaje y equilibrado',
        intro: 'Venta, montaje, equilibrado y reparación de neumáticos de todas las marcas y medidas.',
        alt: 'Neumáticos nuevos',
        points: ['Venta de todas las marcas', 'Montaje y desmontaje', 'Equilibrado computerizado', 'Reparación de pinchazos'],
      },
      preItv: {
        title: 'Pre-ITV',
        tagline: 'Revisión completa',
        intro: 'Revisión completa antes de la ITV para que tu vehículo pase la inspección sin problemas.',
        alt: 'Estación de ITV',
        points: ['Revisión de luces', 'Sistema de frenos', 'Suspensión y dirección', 'Gases de escape'],
      },
    },
  },
  callout: {
    title: '¿Prefieres hablar con nosotros?',
    text: 'Llámanos o escríbenos por WhatsApp en horario de taller y te atendemos personalmente.',
    call: 'Llamar al taller',
    whatsapp: 'Escribir por WhatsApp',
  },
  adLogo: 'Logotipo de AD Parts, red de talleres autorizados',
  process: {
    title: 'Cómo trabajamos',
    subtitle: 'Sin sorpresas, de principio a fin',
    steps: [
      {
        title: 'Pides cita',
        desc: 'Por la web, por teléfono o por WhatsApp. Te confirmamos el día y la hora.',
      },
      {
        title: 'Diagnóstico y presupuesto',
        desc: 'Revisamos el vehículo y te explicamos qué necesita y cuánto cuesta antes de empezar.',
      },
      {
        title: 'Reparación',
        desc: 'Solo hacemos lo que has aprobado, con recambios de calidad.',
      },
      {
        title: 'Te avisamos',
        desc: 'Te llamamos cuando el coche está listo y te explicamos el trabajo realizado.',
      },
    ],
  },
  about: {
    title: 'Quiénes somos',
    subtitle: 'Tu taller de confianza desde 1982',
    paragraphs: [
      'Talleres EMAR El Campello nació en 1982 como un taller familiar y lleva más de 40 años cuidando de los vehículos de El Campello y alrededores.',
      'Para nosotros lo más importante son nuestros clientes. Buscamos siempre lo mejor para ellos y para sus vehículos, en calidad y en precio, con un trato personal, honesto y profesional.',
      'Trabajamos con las marcas más reconocidas y con recambios oficiales, siempre con la mejor relación calidad-precio. Como taller autorizado de AD Parts, garantizamos la calidad y la profesionalidad de cada servicio.',
    ],
  },
  form: {
    title: 'Pide cita o presupuesto',
    subtitle:
      'Rellena el formulario y te contestamos lo antes posible en horario de taller. Si es urgente, llámanos.',
    kindLegend: '¿Qué necesitas?',
    kinds: {
      appointment: 'Pedir cita',
      quote: 'Presupuesto',
      enquiry: 'Consulta',
    },
    sections: {
      contact: 'Tus datos',
      vehicle: 'Tu vehículo',
      request: 'Tu solicitud',
    },
    fields: {
      name: 'Nombre y apellidos',
      phone: 'Teléfono',
      email: 'Correo electrónico',
      emailHint: 'Si lo indicas, te enviamos una copia de la solicitud.',
      plate: 'Matrícula',
      vehicle: 'Marca y modelo',
      vehiclePlaceholder: 'Ej.: Seat León 1.6 TDI 2018',
      mileage: 'Kilómetros aproximados',
      services: 'Servicio',
      servicesHint: 'Puedes marcar varios.',
      date: 'Día preferido',
      dateHint: 'De lunes a viernes (los viernes, solo de 8:00 a 15:00). Te confirmamos la hora por teléfono.',
      slot: 'Franja horaria',
      slots: {
        morning: 'Mañana (8:30–13:30)',
        afternoon: 'Tarde (16:00–19:15)',
      },
      pickup: 'Quiero que recojáis el coche (según disponibilidad)',
      message: 'Cuéntanos qué necesitas',
      messagePlaceholder: 'Ruidos, testigos encendidos, desde cuándo pasa…',
      optional: 'opcional',
      honeypot: 'No rellenes este campo',
    },
    privacy: {
      pre: 'He leído y acepto la',
      link: 'política de privacidad',
      post: '.',
      basicInfo:
        'Responsable: TALLERES EMAR EL CAMPELLO, S.L.U. Finalidad: atender tu solicitud de cita, presupuesto o consulta. Legitimación: tu consentimiento y la aplicación de medidas precontractuales. Destinatarios: no cedemos tus datos a terceros salvo obligación legal; el formulario se entrega a través de Google o, como respaldo, de FormSubmit. Derechos: acceso, rectificación, supresión y los demás que explicamos en la política de privacidad.',
    },
    submit: 'Enviar solicitud',
    sending: 'Enviando…',
    successTitle: '¡Solicitud enviada!',
    successText:
      'Gracias. Te llamaremos lo antes posible para confirmarla. La cita no está confirmada hasta que hablemos contigo.',
    another: 'Enviar otra solicitud',
    failure: 'No hemos podido enviar el formulario. Inténtalo de nuevo o llámanos al',
    errorSummary: 'Revisa los campos marcados:',
    errors: {
      required: 'Este campo es obligatorio.',
      email: 'Escribe un correo electrónico válido.',
      phone: 'Escribe un teléfono válido (9 cifras o con prefijo internacional).',
      plate: 'Escribe una matrícula válida.',
      mileage: 'Escribe solo números.',
      date: 'Escribe una fecha válida.',
      closedDay: 'Ese día el taller está cerrado. Elige de lunes a viernes.',
      closedSlot: 'Los viernes por la tarde el taller está cerrado. Elige la mañana u otro día.',
      tooSoon: 'Elige un día a partir de mañana.',
      tooFar: 'Elige un día dentro de los próximos 90 días.',
      tooLong: 'El texto es demasiado largo.',
      privacy: 'Debes aceptar la política de privacidad para enviar el formulario.',
    },
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Necesito cita previa?',
        a: 'Te recomendamos pedirla para atenderte sin esperas. Puedes hacerlo con el formulario, por teléfono o por WhatsApp, y te confirmamos el día y la hora.',
      },
      {
        q: '¿Pierdo la garantía del fabricante si hago el mantenimiento aquí?',
        a: 'No. La normativa europea permite hacer el mantenimiento en un taller independiente sin perder la garantía, siempre que se sigan las indicaciones del fabricante y se usen recambios de calidad equivalente.',
      },
      {
        q: '¿Me dais presupuesto antes de reparar?',
        a: 'Sí. Antes de empezar te explicamos qué necesita el vehículo y cuánto cuesta. También puedes pedir presupuesto desde esta web.',
      },
      {
        q: '¿Qué garantía tienen las reparaciones?',
        a: 'Todas las reparaciones tienen como mínimo la garantía que fija la ley: 3 meses o 2.000 kilómetros, incluidos materiales y mano de obra, o la de las piezas si es mayor.',
      },
      {
        q: '¿Hacéis la Pre-ITV y lleváis el coche a la ITV?',
        a: 'Sí. Revisamos el vehículo antes de la inspección y, si lo prefieres, nos encargamos de llevarlo a la ITV.',
      },
      {
        q: '¿Recogéis el coche en casa?',
        a: 'Sí, recogemos y devolvemos el vehículo en tu domicilio o lugar de trabajo, según disponibilidad. Indícalo al pedir cita.',
      },
    ],
  },
  contact: {
    title: 'Contacto y cómo llegar',
    subtitle: 'Calle San Ramón, 32 · El Campello (Alicante)',
    address: 'Dirección',
    hours: 'Horario',
    hoursText: 'Lunes a jueves: 8:30–13:30 y 16:00–19:15 · Viernes: 8:00–15:00',
    phone: 'Teléfono',
    whatsapp: 'WhatsApp',
    email: 'Correo electrónico',
    mapTitle: 'Mapa de Talleres EMAR El Campello en Google Maps',
    mapBlocked: 'El mapa de Google Maps está desactivado porque no has aceptado sus cookies.',
    mapLoad: 'Aceptar cookies y ver el mapa',
    mapOpen: 'Abrir en Google Maps',
  },
  legal: {
    notice: 'Aviso legal',
    privacy: 'Política de privacidad',
    cookies: 'Política de cookies',
    cookieSettings: 'Configurar cookies',
    rights: 'Todos los derechos reservados.',
    bindingVersion: '',
  },
  cookieBanner: {
    label: 'Aviso de cookies',
    text: 'Usamos cookies propias necesarias para que la web funcione y, solo si las aceptas, cookies de Google para mostrar el mapa del taller.',
    accept: 'Aceptar cookies',
    reject: 'Rechazar',
  },
  languageSuggestion: {
    text: 'Esta web también está disponible en castellano.',
    yes: 'Ver en castellano',
    no: 'Seguir en este idioma',
  },
  floating: {
    whatsapp: 'Escríbenos por WhatsApp',
    call: 'Llámanos',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La página que buscas no existe o se ha movido.',
    back: 'Volver al inicio',
  },
  redirect: {
    text: 'Esta página se ha movido. Si no te redirige automáticamente, pulsa aquí:',
  },
};
