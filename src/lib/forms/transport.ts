/**
 * Envío de una solicitud ya validada. Dos destinos intercambiables:
 *
 * - Apps Script (principal): manda el correo al taller, el acuse al cliente y,
 *   cuando se active, la tarjeta de Trello. Ver apps-script/README.md.
 * - FormSubmit (respaldo): reenvía al correo del taller. Se usa mientras no
 *   haya URL de Apps Script configurada en src/config/site.ts.
 *
 * Ver docs/adr/0002-formularios-con-apps-script.md.
 */
import { buildSubject, describeSubmission } from './payload.ts';
import type { Submission } from './validation.ts';

export type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

/** Datos que no son de la solicitud y ayudan al servidor a filtrar spam. */
export interface Envelope {
  /** Campo trampa: las personas lo dejan vacío; los robots, no. */
  honeypot: string;
  /** Milisegundos entre que se abrió el formulario y se envió. */
  elapsedMs: number;
}

export interface Transport {
  readonly name: 'apps-script' | 'formsubmit';
  send(submission: Submission, envelope: Envelope): Promise<void>;
}

export class SubmitError extends Error {
  constructor(
    readonly reason: 'network' | 'rejected',
    message: string,
  ) {
    super(message);
    this.name = 'SubmitError';
  }
}

async function post(fetchImpl: FetchLike, url: string, init: RequestInit): Promise<unknown> {
  let response: Response;
  try {
    response = await fetchImpl(url, { method: 'POST', ...init });
  } catch (error) {
    throw new SubmitError('network', `No se pudo conectar: ${String(error)}`);
  }
  if (!response.ok) throw new SubmitError('rejected', `HTTP ${response.status}`);
  try {
    return await response.json();
  } catch {
    throw new SubmitError('rejected', 'Respuesta no válida');
  }
}

export function appsScriptTransport(url: string, fetchImpl: FetchLike): Transport {
  return {
    name: 'apps-script',
    async send(submission, envelope) {
      // text/plain evita la petición previa CORS, que Apps Script no admite.
      // privacy: true porque solo se envían solicitudes ya validadas (casilla marcada).
      const body = JSON.stringify({
        ...submission,
        privacy: true,
        website: envelope.honeypot,
        elapsedMs: envelope.elapsedMs,
      });
      const result = await post(fetchImpl, url, {
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body,
      });
      if (!(result as { ok?: boolean }).ok) throw new SubmitError('rejected', JSON.stringify(result));
    },
  };
}

export function formSubmitTransport(email: string, fetchImpl: FetchLike): Transport {
  return {
    name: 'formsubmit',
    async send(submission, envelope) {
      const fields = Object.fromEntries(describeSubmission(submission));
      const body = {
        _subject: `Web · ${buildSubject(submission)}`,
        _template: 'table',
        _captcha: 'false',
        _honey: envelope.honeypot,
        ...(submission.email ? { _replyto: submission.email } : {}),
        ...fields,
      };
      const result = await post(fetchImpl, `https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      const success = (result as { success?: unknown }).success;
      if (success !== true && success !== 'true') throw new SubmitError('rejected', JSON.stringify(result));
    },
  };
}

export interface TransportConfig {
  appsScriptUrl: string;
  formSubmitEmail: string;
}

/** Apps Script si está configurado; si no, FormSubmit. */
export function createTransport(config: TransportConfig, fetchImpl: FetchLike): Transport {
  return config.appsScriptUrl
    ? appsScriptTransport(config.appsScriptUrl, fetchImpl)
    : formSubmitTransport(config.formSubmitEmail, fetchImpl);
}
