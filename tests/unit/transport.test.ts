import { describe, expect, it, vi } from 'vitest';
import {
  SubmitError,
  appsScriptTransport,
  createTransport,
  formSubmitTransport,
  type FetchLike,
} from '../../src/lib/forms/transport.ts';
import type { Submission } from '../../src/lib/forms/validation.ts';

const submission: Submission = {
  kind: 'appointment',
  lang: 'fr',
  name: 'Ana García',
  phone: '600123456',
  email: 'ana@example.com',
  plate: '1234ABC',
  vehicle: 'Seat León',
  mileage: '',
  services: ['maintenance', 'airCon'],
  date: '2026-12-21',
  slot: 'afternoon',
  pickup: true,
  message: '',
};
const envelope = { honeypot: '', elapsedMs: 12000 };

const respond = (body: unknown, status = 200): FetchLike =>
  vi.fn(async () => new Response(JSON.stringify(body), { status }));

describe('Apps Script', () => {
  it('envía JSON como text/plain (sin petición previa CORS) con los datos antispam', async () => {
    const fetchMock = respond({ ok: true });
    await appsScriptTransport('https://script.example/exec', fetchMock).send(submission, envelope);

    const [url, init] = vi.mocked(fetchMock).mock.calls[0]!;
    expect(url).toBe('https://script.example/exec');
    expect(init.method).toBe('POST');
    expect(init.headers).toEqual({ 'Content-Type': 'text/plain;charset=utf-8' });
    expect(JSON.parse(init.body as string)).toEqual({ ...submission, privacy: true, website: '', elapsedMs: 12000 });
  });

  it('falla si el servidor rechaza la solicitud', async () => {
    const transport = appsScriptTransport('https://x', respond({ ok: false, error: 'invalid' }));
    await expect(transport.send(submission, envelope)).rejects.toMatchObject({ reason: 'rejected' });
  });
});

describe('FormSubmit (respaldo)', () => {
  it('manda los campos con etiquetas en castellano, asunto y responder-a', async () => {
    const fetchMock = respond({ success: 'true' });
    await formSubmitTransport('taller@example.com', fetchMock).send(submission, envelope);

    const [url, init] = vi.mocked(fetchMock).mock.calls[0]!;
    expect(url).toBe('https://formsubmit.co/ajax/taller%40example.com');
    const body = JSON.parse(init.body as string);
    expect(body).toMatchObject({
      _subject: 'Web · Cita · Ana García · 1234ABC · 21/12/2026',
      _replyto: 'ana@example.com',
      _template: 'table',
      Servicios: 'Servicio rápido, Climatización',
      Franja: 'Tarde (16:00–20:00)',
      'Recogida del vehículo': 'Sí',
      'Idioma del cliente': 'Français',
    });
    expect(body).not.toHaveProperty('Mensaje');
  });

  it('falla si FormSubmit no confirma el envío', async () => {
    const transport = formSubmitTransport('t@example.com', respond({ success: 'false' }));
    await expect(transport.send(submission, envelope)).rejects.toBeInstanceOf(SubmitError);
  });
});

describe('errores de red y de servidor', () => {
  it('distingue fallo de red de respuesta HTTP de error', async () => {
    const offline: FetchLike = async () => {
      throw new TypeError('Failed to fetch');
    };
    await expect(appsScriptTransport('https://x', offline).send(submission, envelope)).rejects.toMatchObject({
      reason: 'network',
    });
    await expect(appsScriptTransport('https://x', respond({}, 500)).send(submission, envelope)).rejects.toMatchObject({
      reason: 'rejected',
    });
  });

  it('respuesta que no es JSON', async () => {
    const html: FetchLike = async () => new Response('<html>', { status: 200 });
    await expect(appsScriptTransport('https://x', html).send(submission, envelope)).rejects.toMatchObject({
      reason: 'rejected',
    });
  });
});

describe('createTransport', () => {
  const fetchMock = respond({});
  it('usa Apps Script si hay URL y FormSubmit si no', () => {
    expect(createTransport({ appsScriptUrl: 'https://x', formSubmitEmail: 'a@b.es' }, fetchMock).name).toBe('apps-script');
    expect(createTransport({ appsScriptUrl: '', formSubmitEmail: 'a@b.es' }, fetchMock).name).toBe('formsubmit');
  });
});
