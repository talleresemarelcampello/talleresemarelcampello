/**
 * Configuración del backend de formularios de Talleres EMAR El Campello.
 *
 * Los datos privados (claves de Trello) NO van aquí: se guardan en
 * Configuración del proyecto › Propiedades del script. Ver README.md.
 */

/** Versión del script. Súbela en cada cambio (la CI lo comprueba). */
const VERSION = '1.1.0';

/** Reglas de los formularios. Deben coincidir con src/lib/forms/fields.ts (hay un test). */
const FORM_RULES = {
  kinds: ['appointment', 'quote', 'enquiry'],
  required: {
    appointment: ['name', 'phone', 'plate', 'vehicle', 'services', 'date', 'slot', 'privacy'],
    quote: ['name', 'phone', 'vehicle', 'services', 'message', 'privacy'],
    enquiry: ['name', 'phone', 'message', 'privacy'],
  },
  maxLength: { name: 100, phone: 20, email: 254, plate: 12, vehicle: 100, mileage: 7, message: 2000 },
  services: ['maintenance', 'mechanics', 'electrical', 'injection', 'airCon', 'preItv', 'diagnosis', 'tyres', 'pickup'],
  slots: ['morning', 'afternoon'],
  /** Franjas en las que el taller cierra, por día de la semana (5 = viernes). */
  closedSlots: { 5: ['afternoon'] },
  langs: ['es', 'en', 'de', 'fr', 'ca'],
  /** Milisegundos mínimos entre abrir y enviar el formulario (antispam). */
  minElapsedMs: 3000,
  /** Envíos máximos por teléfono y por hora (antispam). */
  maxPerPhonePerHour: 5,
};

/**
 * Lee la configuración de las propiedades del script.
 * @param {GoogleAppsScript.Properties.Properties} props
 */
function readConfig_(props) {
  const get = (key) => (props.getProperty(key) || '').trim();
  return {
    notifyEmail: get('NOTIFY_EMAIL') || 'talleresemarelcampello@gmail.com',
    sendAcknowledgement: get('SEND_ACK') !== 'false',
    trello: {
      key: get('TRELLO_KEY'),
      token: get('TRELLO_TOKEN'),
      defaultListId: get('TRELLO_LIST_ID'),
      listIds: {
        appointment: get('TRELLO_LIST_ID_APPOINTMENT'),
        quote: get('TRELLO_LIST_ID_QUOTE'),
        enquiry: get('TRELLO_LIST_ID_ENQUIRY'),
      },
      labelIds: get('TRELLO_LABEL_IDS'),
    },
  };
}
