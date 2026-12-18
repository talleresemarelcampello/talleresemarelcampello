/**
 * Carga los ficheros .gs de apps-script/ en un contexto aislado de Node, como
 * hace Google (todas las funciones en el ámbito global), con dobles de los
 * servicios de Google.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

const DIR = join(import.meta.dirname, '..', '..', 'apps-script');
export const GS_FILES = ['Config.gs', 'Validation.gs', 'Format.gs', 'Notifiers.gs', 'Main.gs'];

export function loadAppsScript(globals: Record<string, unknown> = {}): Record<string, any> {
  const context = vm.createContext({ console, ...globals });
  for (const file of GS_FILES) {
    vm.runInContext(readFileSync(join(DIR, file), 'utf8'), context, { filename: file });
  }
  // const/let de nivel superior no quedan en el objeto global: se exponen aquí.
  const exported = vm.runInContext(
    '({ VERSION, FORM_RULES, ACK, SERVICE_LABEL, KIND_LABEL, LANG_LABEL })',
    context,
  ) as Record<string, unknown>;
  return Object.assign(context, exported);
}

export interface SentMail {
  to: string;
  subject: string;
  body: string;
  htmlBody?: string;
  replyTo?: string;
}

/** Dobles de MailApp, UrlFetchApp, PropertiesService, CacheService y console. */
export function fakeDeps(properties: Record<string, string> = {}, trelloStatus = 200) {
  const mails: SentMail[] = [];
  const fetches: { url: string; options: { payload: string } }[] = [];
  const logs: string[] = [];
  const cacheStore = new Map<string, string>();
  return {
    mails,
    fetches,
    logs,
    deps: {
      mailApp: { sendEmail: (message: SentMail) => mails.push(message) },
      urlFetchApp: {
        fetch: (url: string, options: { payload: string }) => {
          fetches.push({ url, options });
          return { getResponseCode: () => trelloStatus, getContentText: () => 'respuesta de Trello' };
        },
      },
      props: { getProperty: (key: string) => properties[key] ?? null },
      cache: {
        get: (key: string) => cacheStore.get(key) ?? null,
        put: (key: string, value: string) => cacheStore.set(key, value),
      },
      logger: { log: (message: string) => logs.push(message) },
      today: () => '2026-12-18',
      now: () => '18/12/2026 10:00',
    },
  };
}

export function validAppointment(overrides: Record<string, unknown> = {}) {
  return {
    kind: 'appointment',
    lang: 'es',
    name: 'Ana García',
    phone: '600 123 456',
    email: 'ana@example.com',
    plate: '1234 abc',
    vehicle: 'Seat León',
    services: ['maintenance', 'tyres'],
    date: '2026-12-21',
    slot: 'morning',
    pickup: true,
    message: 'Hace ruido al frenar',
    privacy: true,
    website: '',
    elapsedMs: 15000,
    ...overrides,
  };
}
