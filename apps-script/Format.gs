/**
 * Cómo se presenta una solicitud: correo al taller (en castellano), acuse al
 * cliente (en su idioma) y tarjeta de Trello.
 */

const KIND_LABEL = { appointment: 'Cita', quote: 'Presupuesto', enquiry: 'Consulta' };

const SERVICE_LABEL = {
  maintenance: 'Servicio rápido',
  mechanics: 'Mecánica general',
  electrical: 'Electricidad del automóvil',
  injection: 'Inyección y motor',
  airCon: 'Climatización',
  preItv: 'Pre-ITV',
  diagnosis: 'Diagnosis por ordenador',
  tyres: 'Neumáticos',
  pickup: 'Recogida de vehículos',
};

const SLOT_LABEL = { morning: 'Mañana (8:30–13:30)', afternoon: 'Tarde (16:00–19:15)' };

const LANG_LABEL = { es: 'Español', en: 'English', de: 'Deutsch', fr: 'Français', ca: 'Valencià' };

/** Acuse de recibo al cliente, en su idioma. */
const ACK = {
  es: {
    subject: 'Hemos recibido tu solicitud · Talleres EMAR El Campello',
    body: 'Hola, {name}:\n\nGracias por escribirnos. Hemos recibido tu solicitud y te llamaremos lo antes posible en horario de taller (lunes a jueves, 8:30–13:30 y 16:00–19:15; viernes, 8:00–15:00) para confirmarla. La cita no está confirmada hasta que hablemos contigo.\n\nSi es urgente, llámanos al 965 630 331.\n\nTalleres EMAR El Campello',
  },
  en: {
    subject: 'We have received your request · Talleres EMAR El Campello',
    body: 'Hello {name},\n\nThank you for contacting us. We have received your request and will call you as soon as possible during opening hours (Monday to Thursday, 8:30–13:30 and 16:00–19:15; Friday, 8:00–15:00) to confirm it. Your appointment is not confirmed until we have spoken to you.\n\nIf it is urgent, call us on +34 965 630 331.\n\nTalleres EMAR El Campello',
  },
  de: {
    subject: 'Wir haben Ihre Anfrage erhalten · Talleres EMAR El Campello',
    body: 'Hallo {name},\n\nvielen Dank für Ihre Nachricht. Wir haben Ihre Anfrage erhalten und rufen Sie so bald wie möglich während der Öffnungszeiten (Montag bis Donnerstag, 8:30–13:30 und 16:00–19:15; Freitag, 8:00–15:00) an, um sie zu bestätigen. Der Termin ist erst bestätigt, wenn wir mit Ihnen gesprochen haben.\n\nIn dringenden Fällen erreichen Sie uns unter +34 965 630 331.\n\nTalleres EMAR El Campello',
  },
  fr: {
    subject: 'Nous avons bien reçu votre demande · Talleres EMAR El Campello',
    body: 'Bonjour {name},\n\nMerci de nous avoir écrit. Nous avons bien reçu votre demande et nous vous appellerons dès que possible pendant les heures d’ouverture (du lundi au jeudi, 8:30–13:30 et 16:00–19:15 ; le vendredi, 8:00–15:00) pour la confirmer. Le rendez-vous n’est confirmé qu’après notre appel.\n\nEn cas d’urgence, appelez-nous au +34 965 630 331.\n\nTalleres EMAR El Campello',
  },
  ca: {
    subject: 'Hem rebut la teua sol·licitud · Talleres EMAR El Campello',
    body: 'Hola, {name}:\n\nGràcies per escriure’ns. Hem rebut la teua sol·licitud i et telefonarem al més prompte possible en horari de taller (de dilluns a dijous, 8:30–13:30 i 16:00–19:15; divendres, 8:00–15:00) per a confirmar-la. La cita no està confirmada fins que parlem amb tu.\n\nSi és urgent, telefona’ns al 965 630 331.\n\nTalleres EMAR El Campello',
  },
};

function spanishDate_(isoDate) {
  const parts = isoDate.split('-');
  return parts[2] + '/' + parts[1] + '/' + parts[0];
}

/** "Cita · Ana García · 1234ABC · 21/12/2026" */
function buildSubject_(s) {
  const parts = [KIND_LABEL[s.kind], s.name];
  if (s.plate) parts.push(s.plate);
  else if (s.vehicle) parts.push(s.vehicle);
  if (s.date) parts.push(spanishDate_(s.date));
  return parts.join(' · ');
}

/** Filas [etiqueta, valor] sin las vacías. */
function describe_(s) {
  return [
    ['Tipo', KIND_LABEL[s.kind]],
    ['Nombre', s.name],
    ['Teléfono', s.phone],
    ['Correo', s.email],
    ['Matrícula', s.plate],
    ['Vehículo', s.vehicle],
    ['Kilómetros', s.mileage],
    ['Servicios', s.services.map((id) => SERVICE_LABEL[id]).join(', ')],
    ['Día preferido', s.date ? spanishDate_(s.date) : ''],
    ['Franja', s.slot ? SLOT_LABEL[s.slot] : ''],
    ['Recogida del vehículo', s.pickup ? 'Sí' : ''],
    ['Mensaje', s.message],
    ['Idioma del cliente', LANG_LABEL[s.lang]],
  ].filter((row) => row[1] !== '');
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildEmailText_(s) {
  return describe_(s)
    .map((row) => row[0] + ': ' + row[1])
    .join('\n');
}

function buildEmailHtml_(s) {
  const rows = describe_(s)
    .map(
      (row) =>
        '<tr><th align="left" style="padding:6px 12px;background:#f3f6fb">' +
        escapeHtml_(row[0]) +
        '</th><td style="padding:6px 12px;white-space:pre-wrap">' +
        escapeHtml_(row[1]) +
        '</td></tr>',
    )
    .join('');
  const tel = 'tel:' + escapeHtml_(s.phone);
  return (
    '<h2 style="font-family:sans-serif">Nueva solicitud desde la web</h2>' +
    '<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">' +
    rows +
    '</table>' +
    '<p style="font-family:sans-serif"><a href="' + tel + '">Llamar al cliente</a></p>'
  );
}

function buildAck_(s) {
  const t = ACK[s.lang] || ACK.es;
  return { subject: t.subject, body: t.body.replace('{name}', s.name) };
}

/** Tarjeta de Trello: título corto y descripción en Markdown. */
function buildTrelloCard_(s, receivedAt) {
  const description = describe_(s)
    .map((row) => '**' + row[0] + ':** ' + row[1])
    .join('\n');
  return {
    name: buildSubject_(s),
    desc: description + '\n\n_Recibida desde la web el ' + receivedAt + '._',
    due: s.date ? s.date + 'T08:00:00.000Z' : '',
  };
}
