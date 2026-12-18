/**
 * Ajustes técnicos de la web (no son textos visibles: esos están en src/i18n).
 */
import { BUSINESS } from './business.ts';

/** URL pública canónica (ver public/CNAME). */
export const SITE_URL = 'https://talleresemarelcampello.es';

/**
 * Envío de formularios. Ver docs/adr/0002-formularios-con-apps-script.md.
 *
 * - `appsScriptUrl`: URL del despliegue web de apps-script/. Si está vacía, el
 *   formulario usa FormSubmit como respaldo, que reenvía al correo del taller.
 * - `formSubmitEmail`: destino del respaldo.
 */
export const FORMS = {
  appsScriptUrl: '',
  formSubmitEmail: BUSINESS.email,
  /** Segundos mínimos entre abrir la página y enviar (antispam). */
  minFillSeconds: 3,
  /** Días máximos de antelación para pedir cita. */
  maxDaysAhead: 90,
} as const;

/** Búsqueda que usan el mapa y el enlace "Abrir en Google Maps". */
export const MAP_QUERY = `${BUSINESS.tradeName}, ${BUSINESS.address.full}`;

/**
 * URLs antiguas que se mantienen como redirección (no se indexan).
 * Clave: ruta sin ".html". Valor: destino.
 */
export const REDIRECTS: Record<string, string> = {
  legal: '/politica-cookies.html',
  'legal-en': '/politica-cookies.html',
  'legal-de': '/politica-cookies.html',
  'legal-fr': '/politica-cookies.html',
  'legal-ca': '/politica-cookies.html',
  lopd: '/politica-privacidad.html',
  'lopd-ca': '/politica-privacidad.html',
};

/** Rutas de las páginas legales (en castellano, versión vinculante). */
export const LEGAL_PATHS = {
  notice: '/aviso-legal.html',
  privacy: '/politica-privacidad.html',
  cookies: '/politica-cookies.html',
} as const;

/** Cookies propias. Cada una debe estar documentada en la política de cookies (hay un test). */
export const COOKIES = {
  consent: { name: 'cookieConsent', maxAgeDays: 365 },
  language: { name: 'lang_preference', maxAgeDays: 30 },
} as const;
