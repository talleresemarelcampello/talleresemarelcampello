/** Textos visibles en valencià. Mismas claves que es.ts. */
import type { Dictionary } from './types.ts';

export const ca: Dictionary = {
  meta: {
    title: 'Talleres EMAR El Campello · Taller mecànic des de 1982',
    description:
      'Taller mecànic familiar al Campello (Alacant) des de 1982. Mecànica, electricitat, climatització, pneumàtics i Pre-ITV. Demana cita o pressupost en línia.',
  },
  nav: {
    skip: 'Saltar al contingut',
    menu: 'Menú',
    services: 'Serveis',
    process: 'Com treballem',
    about: 'Qui som',
    faq: 'Preguntes',
    contact: 'Contacte',
    book: 'Demanar cita',
    call: 'Telefonar',
    language: 'Idioma',
  },
  hero: {
    eyebrow: 'Taller mecànic al Campello des de 1982',
    title: 'El teu cotxe, en mans de confiança',
    subtitle:
      'Mecànica, electricitat, climatització, pneumàtics i Pre-ITV per a totes les marques. Demana cita en línia i te la confirmem per telèfon.',
    primary: 'Demanar cita',
    secondary: 'Demanar pressupost',
  },
  services: {
    title: 'Els nostres serveis',
    subtitle: 'Tot el que necessita el teu cotxe, en un sol taller',
    book: 'Demanar cita',
    items: {
      maintenance: {
        title: 'Servei ràpid',
        desc: 'Canvi d’oli, filtres i manteniment bàsic. Servei ràpid i eficient per al dia a dia.',
      },
      mechanics: {
        title: 'Mecànica general',
        desc: 'Reparació i manteniment de motor, transmissió, frens, distribució, embragatges i la resta de sistemes mecànics.',
      },
      electrical: {
        title: 'Electricitat de l’automòbil',
        desc: 'Diagnòstic i reparació de sistemes elèctrics, alternadors, bateries i components electrònics.',
      },
      injection: {
        title: 'Injecció i motor',
        desc: 'Especialistes en sistemes d’injecció dièsel i gasolina, reparació de motors i optimització del rendiment.',
      },
      airCon: {
        title: 'Climatització',
        desc: 'Manteniment, reparació i recàrrega de l’aire condicionat del teu vehicle.',
      },
      preItv: {
        title: 'Pre-ITV',
        desc: 'Revisió completa abans de la ITV perquè el teu vehicle passe sense problemes. També et portem el cotxe a la ITV.',
      },
      diagnosis: {
        title: 'Diagnosi per ordinador',
        desc: 'Diagnòstic avançat amb equips d’última generació per a detectar qualsevol avaria.',
      },
      tyres: {
        title: 'Pneumàtics',
        desc: 'Venda, muntatge, equilibratge i reparació de pneumàtics. Totes les marques i mesures.',
      },
      pickup: {
        title: 'Recollida de vehicles',
        desc: 'Arrepleguem i et tornem el cotxe al teu domicili o lloc de treball, segons disponibilitat.',
      },
    },
  },
  status: {
    open: 'Obert ara',
    closed: 'Tancat ara',
    closesAt: 'Tanca a les {time}',
    opensAt: 'Obri {day} a les {time}',
    today: 'hui',
    tomorrow: 'demà',
  },
  trust: {
    items: [
      { title: 'Des de 1982', desc: 'Més de 40 anys cuidant cotxes al Campello.' },
      { title: 'Taller autoritzat AD Parts', desc: 'Recanvis de qualitat i el suport d’una xarxa nacional.' },
      { title: 'Garantia en cada reparació', desc: 'Com a mínim 3 mesos o 2.000 km, peces i mà d’obra.' },
      { title: 'Pressupost abans de reparar', desc: 'Saps què es fa i quant costa abans de començar.' },
    ],
  },
  specialties: {
    title: 'Especialitats',
    subtitle: 'Coneix els nostres serveis especialitzats d’automoció',
    items: {
      mechanics: {
        title: 'Mecànica general',
        tagline: 'Reparació integral',
        intro: 'Servei complet de mecànica general per a tota mena de vehicles.',
        alt: 'Mecànic reparant un motor',
        points: ['Reparació de motors', 'Sistemes de frens', 'Transmissió i embragatge', 'Suspensió i direcció'],
      },
      electrical: {
        title: 'Electricitat',
        tagline: 'Diagnosi per ordinador',
        intro: 'Especialistes en electricitat de l’automòbil amb equips de diagnòstic avançat.',
        alt: 'Mecànic revisant components amb una eina',
        points: ['Alternadors i motors d’arrancada', 'Sistemes de càrrega', 'Reparació de centraletes', 'Instal·lacions elèctriques'],
      },
      injection: {
        title: 'Injecció',
        tagline: 'Diagnosi avançada',
        intro: 'Servei especialitzat en sistemes d’injecció i diagnosi per ordinador.',
        alt: 'Injectors d’un motor dièsel',
        points: ['Sistemes d’injecció dièsel i gasolina', 'Diagnosi per ordinador', 'Reparació d’injectors', 'Optimització del motor'],
      },
      airCon: {
        title: 'Climatització',
        tagline: 'Aire condicionat',
        intro: 'Servei complet de climatització i aire condicionat del vehicle.',
        alt: 'Comandaments de climatització d’un cotxe',
        points: ['Recàrrega de gas refrigerant', 'Reparació de compressors', 'Neteja i desinfecció', 'Manteniment preventiu'],
      },
      tyres: {
        title: 'Pneumàtics',
        tagline: 'Muntatge i equilibratge',
        intro: 'Venda, muntatge, equilibratge i reparació de pneumàtics de totes les marques i mesures.',
        alt: 'Pneumàtics nous',
        points: ['Venda de totes les marques', 'Muntatge i desmuntatge', 'Equilibratge per ordinador', 'Reparació de punxades'],
      },
      preItv: {
        title: 'Pre-ITV',
        tagline: 'Revisió completa',
        intro: 'Revisió completa abans de la ITV perquè el teu vehicle passe la inspecció sense problemes.',
        alt: 'Estació d’ITV',
        points: ['Revisió de llums', 'Sistema de frens', 'Suspensió i direcció', 'Gasos d’escapament'],
      },
    },
  },
  callout: {
    title: 'Prefereixes parlar amb nosaltres?',
    text: 'Telefona’ns o escriu-nos per WhatsApp en horari de taller i t’atendrem personalment.',
    call: 'Telefonar al taller',
    whatsapp: 'Escriure per WhatsApp',
  },
  adLogo: 'Logotip d’AD Parts, xarxa de tallers autoritzats',
  process: {
    title: 'Com treballem',
    subtitle: 'Sense sorpreses, de principi a fi',
    steps: [
      { title: 'Demanes cita', desc: 'Per la web, per telèfon o per WhatsApp. Et confirmem el dia i l’hora.' },
      {
        title: 'Diagnòstic i pressupost',
        desc: 'Revisem el vehicle i t’expliquem què necessita i quant costa abans de començar.',
      },
      { title: 'Reparació', desc: 'Només fem el que has aprovat, amb recanvis de qualitat.' },
      { title: 'T’avisem', desc: 'Et telefonem quan el cotxe està llest i t’expliquem el treball fet.' },
    ],
  },
  about: {
    title: 'Qui som',
    subtitle: 'El teu taller de confiança des de 1982',
    paragraphs: [
      'Talleres EMAR El Campello va nàixer el 1982 com un taller familiar i fa més de 40 anys que cuida els vehicles del Campello i els voltants.',
      'Per a nosaltres el més important són els nostres clients. Busquem sempre el millor per a ells i per als seus vehicles, en qualitat i en preu, amb un tracte personal, honest i professional.',
      'Treballem amb les marques més reconegudes i amb recanvis oficials, sempre amb la millor relació qualitat-preu. Com a taller autoritzat d’AD Parts, garantim la qualitat i la professionalitat de cada servei.',
    ],
  },
  form: {
    title: 'Demana cita o pressupost',
    subtitle:
      'Ompli el formulari i et contestem al més prompte possible en horari de taller. Si és urgent, telefona’ns.',
    kindLegend: 'Què necessites?',
    kinds: { appointment: 'Demanar cita', quote: 'Pressupost', enquiry: 'Consulta' },
    sections: { contact: 'Les teues dades', vehicle: 'El teu vehicle', request: 'La teua sol·licitud' },
    fields: {
      name: 'Nom i cognoms',
      phone: 'Telèfon',
      email: 'Correu electrònic',
      emailHint: 'Si l’indiques, t’enviem una còpia de la sol·licitud.',
      plate: 'Matrícula',
      vehicle: 'Marca i model',
      vehiclePlaceholder: 'Ex.: Seat León 1.6 TDI 2018',
      mileage: 'Quilòmetres aproximats',
      services: 'Servei',
      servicesHint: 'Pots marcar-ne diversos.',
      date: 'Dia preferit',
      dateHint: 'De dilluns a divendres (els divendres, només de 8:00 a 15:00). Et confirmem l’hora per telèfon.',
      slot: 'Franja horària',
      slots: { morning: 'Matí (8:30–13:30)', afternoon: 'Vesprada (16:00–19:15)' },
      pickup: 'Vull que arrepleguen el cotxe (segons disponibilitat)',
      message: 'Conta’ns què necessites',
      messagePlaceholder: 'Sorolls, testimonis encesos, des de quan passa…',
      optional: 'opcional',
      honeypot: 'No omplis aquest camp',
    },
    privacy: {
      pre: 'He llegit i accepte la',
      link: 'política de privacitat',
      post: '.',
      basicInfo:
        'Responsable: TALLERES EMAR EL CAMPELLO, S.L.U. Finalitat: atendre la teua sol·licitud de cita, pressupost o consulta. Legitimació: el teu consentiment i l’aplicació de mesures precontractuals. Destinataris: no cedim les teues dades a tercers excepte obligació legal; el formulari s’entrega a través de Google o, com a alternativa, de FormSubmit. Drets: accés, rectificació, supressió i els altres que expliquem en la política de privacitat.',
    },
    submit: 'Enviar sol·licitud',
    sending: 'S’està enviant…',
    successTitle: 'Sol·licitud enviada!',
    successText:
      'Gràcies. Et telefonarem al més prompte possible per a confirmar-la. La cita no està confirmada fins que parlem amb tu.',
    another: 'Enviar una altra sol·licitud',
    failure: 'No hem pogut enviar el formulari. Torna-ho a intentar o telefona’ns al',
    errorSummary: 'Revisa els camps marcats:',
    errors: {
      required: 'Aquest camp és obligatori.',
      email: 'Escriu un correu electrònic vàlid.',
      phone: 'Escriu un telèfon vàlid (9 xifres o amb prefix internacional).',
      plate: 'Escriu una matrícula vàlida.',
      mileage: 'Escriu només números.',
      date: 'Escriu una data vàlida.',
      closedDay: 'Eixe dia el taller està tancat. Tria de dilluns a divendres.',
      closedSlot: 'Els divendres de vesprada el taller està tancat. Tria el matí o un altre dia.',
      tooSoon: 'Tria un dia a partir de demà.',
      tooFar: 'Tria un dia dins dels pròxims 90 dies.',
      tooLong: 'El text és massa llarg.',
      privacy: 'Has d’acceptar la política de privacitat per a enviar el formulari.',
    },
  },
  faq: {
    title: 'Preguntes freqüents',
    items: [
      {
        q: 'Necessite cita prèvia?',
        a: 'Et recomanem demanar-la per a atendre’t sense esperes. Pots fer-ho amb el formulari, per telèfon o per WhatsApp, i et confirmem el dia i l’hora.',
      },
      {
        q: 'Perd la garantia del fabricant si faig el manteniment ací?',
        a: 'No. La normativa europea permet fer el manteniment en un taller independent sense perdre la garantia, sempre que se seguisquen les indicacions del fabricant i s’usen recanvis de qualitat equivalent.',
      },
      {
        q: 'Em doneu pressupost abans de reparar?',
        a: 'Sí. Abans de començar t’expliquem què necessita el vehicle i quant costa. També pots demanar pressupost des d’aquesta web.',
      },
      {
        q: 'Quina garantia tenen les reparacions?',
        a: 'Totes les reparacions tenen com a mínim la garantia que fixa la llei: 3 mesos o 2.000 quilòmetres, inclosos materials i mà d’obra, o la de les peces si és major.',
      },
      {
        q: 'Feu la Pre-ITV i porteu el cotxe a la ITV?',
        a: 'Sí. Revisem el vehicle abans de la inspecció i, si ho prefereixes, ens encarreguem de portar-lo a la ITV.',
      },
      {
        q: 'Arreplegueu el cotxe a casa?',
        a: 'Sí, arrepleguem i tornem el vehicle al teu domicili o lloc de treball, segons disponibilitat. Indica-ho en demanar cita.',
      },
    ],
  },
  contact: {
    title: 'Contacte i com arribar',
    subtitle: 'Calle San Ramón, 32 · El Campello (Alacant)',
    address: 'Adreça',
    hours: 'Horari',
    hoursText: 'De dilluns a dijous: 8:30–13:30 i 16:00–19:15 · Divendres: 8:00–15:00',
    phone: 'Telèfon',
    whatsapp: 'WhatsApp',
    email: 'Correu electrònic',
    mapTitle: 'Mapa de Talleres EMAR El Campello a Google Maps',
    mapBlocked: 'El mapa de Google Maps està desactivat perquè no has acceptat les seues galetes.',
    mapLoad: 'Acceptar galetes i veure el mapa',
    mapOpen: 'Obrir en Google Maps',
  },
  legal: {
    notice: 'Avís legal',
    privacy: 'Política de privacitat',
    cookies: 'Política de galetes',
    cookieSettings: 'Configurar galetes',
    rights: 'Tots els drets reservats.',
    bindingVersion: 'Els textos legals es publiquen en castellà, que és la versió jurídicament vinculant.',
  },
  cookieBanner: {
    label: 'Avís de galetes',
    text: 'Utilitzem galetes pròpies necessàries perquè el web funcione i, només si les acceptes, galetes de Google per a mostrar el mapa del taller.',
    accept: 'Acceptar galetes',
    reject: 'Rebutjar',
  },
  languageSuggestion: {
    text: 'Aquest web també està disponible en valencià.',
    yes: 'Veure en valencià',
    no: 'Continuar en castellà',
  },
  floating: { whatsapp: 'Escriu-nos per WhatsApp', call: 'Telefona’ns' },
  notFound: {
    title: 'Pàgina no trobada',
    text: 'La pàgina que busques no existix o s’ha mogut.',
    back: 'Tornar a l’inici',
  },
  redirect: { text: 'Aquesta pàgina s’ha mogut. Si no et redirigix automàticament, fes clic ací:' },
};
