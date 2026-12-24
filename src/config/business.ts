/**
 * Datos de la empresa: única fuente de verdad para el aviso legal, la política
 * de privacidad, el pie, el formulario y los datos estructurados (schema.org).
 *
 * Regla del proyecto: nunca inventes datos legales. Si falta alguno, pregunta
 * al titular. Ver AGENTS.md › "Datos de la empresa".
 */
export const BUSINESS = {
  legalName: 'TALLERES EMAR EL CAMPELLO, S.L.U.',
  tradeName: 'Talleres EMAR El Campello',
  taxId: 'B42541482',
  foundedYear: 1982,
  address: {
    street: 'Calle San Ramón, 32',
    postalCode: '03560',
    city: 'El Campello',
    province: 'Alicante',
    country: 'ES',
    /** Dirección en una línea, tal y como aparece en los textos legales. */
    full: 'Calle San Ramón, 32, 03560 El Campello (Alicante)',
  },
  phone: { display: '965 630 331', href: 'tel:+34965630331', e164: '+34965630331' },
  whatsapp: { display: '667 640 479', href: 'https://wa.me/34667640479' },
  email: 'talleresemarelcampello@gmail.com',
  domain: 'talleresemarelcampello.es',
  /**
   * Inscripción en el Registro Mercantil (art. 10 LSSI). Fuente:
   * BORME-A-2017-239-03 (19/12/2017), anuncio 493469 de constitución.
   * Si se deja vacío, la línea no se muestra.
   */
  commercialRegistry:
    'Registro Mercantil de Alicante, Tomo 4084, Folio 28, Sección 8.ª, Hoja A-157738, Inscripción 1.ª',
  /** Horario de apertura, por grupos de días. Días: 1 = lunes … 7 = domingo (ISO 8601). */
  openingHours: [
    {
      days: [1, 2, 3, 4],
      ranges: [
        { opens: '08:30', closes: '13:30' },
        { opens: '16:00', closes: '19:15' },
      ],
    },
    { days: [5], ranges: [{ opens: '08:00', closes: '15:00' }] },
  ],
} as const;

/** Fecha de la última revisión de los textos legales. */
export const LEGAL_UPDATED = '18 de diciembre de 2026';

/** Encargados del tratamiento y prestadores que reciben datos a través de la web. */
export const DATA_PROCESSORS = [
  {
    name: 'GitHub, Inc. (GitHub Pages)',
    purpose:
      'Alojamiento de la web. Registra datos técnicos de la conexión, como la dirección IP, por motivos de seguridad.',
    policy: 'https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement',
  },
  {
    name: 'Google LLC (Gmail, Google Apps Script y Google Maps)',
    purpose:
      'Recibe los formularios de cita, presupuesto y consulta y los entrega en nuestro correo; mapa de ubicación del taller (el mapa solo se carga si aceptas las cookies).',
    policy: 'https://policies.google.com/privacy?hl=es',
  },
  {
    name: 'FormSubmit (formsubmit.co)',
    purpose:
      'Servicio de respaldo que reenvía el formulario a nuestro correo cuando no está disponible el principal.',
    policy: 'https://formsubmit.co/',
  },
  {
    name: 'WhatsApp Ireland Ltd.',
    purpose: 'Mensajería, solo si decides escribirnos por WhatsApp.',
    policy: 'https://www.whatsapp.com/legal/privacy-policy-eea',
  },
] as const;
