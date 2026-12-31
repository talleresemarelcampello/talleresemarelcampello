import { describe, expect, it } from 'vitest';
import { fakeDeps, loadAppsScript, validAppointment } from './load.ts';

const gs = loadAppsScript();
const post = (body: unknown, fake = fakeDeps()) => gs.handleSubmission_(JSON.stringify(body), fake.deps);

describe('Apps Script: recepción de solicitudes', () => {
  it('envía el correo al taller con el asunto, los datos y responder-a del cliente', () => {
    const fake = fakeDeps();
    const result = post(validAppointment(), fake);

    expect(result).toEqual({ ok: true, delivered: ['email', 'ack'] });
    const toWorkshop = fake.mails[0]!;
    expect(toWorkshop.to).toBe('talleresemarelcampello@gmail.com');
    expect(toWorkshop.subject).toBe('Web · Cita · Ana García · 1234ABC · 21/12/2026');
    expect(toWorkshop.replyTo).toBe('ana@example.com');
    expect(toWorkshop.body).toContain('Servicios: Servicio rápido, Neumáticos');
    expect(toWorkshop.body).toContain('Recogida del vehículo: Sí');
    expect(toWorkshop.body).toContain('Franja: Mañana (8:30–13:30)');
  });

  it('manda el acuse al cliente en su idioma', () => {
    const fake = fakeDeps();
    post(validAppointment({ lang: 'de' }), fake);
    const ack = fake.mails[1]!;
    expect(ack.to).toBe('ana@example.com');
    expect(ack.subject).toContain('Wir haben Ihre Anfrage erhalten');
    expect(ack.body).toContain('Hallo Ana García');
  });

  it('no manda acuse si el cliente no deja correo ni si está desactivado', () => {
    const sinCorreo = fakeDeps();
    post(validAppointment({ email: '' }), sinCorreo);
    expect(sinCorreo.mails).toHaveLength(1);

    const desactivado = fakeDeps({ SEND_ACK: 'false' });
    post(validAppointment(), desactivado);
    expect(desactivado.mails).toHaveLength(1);
  });

  it('usa NOTIFY_EMAIL si está configurado', () => {
    const fake = fakeDeps({ NOTIFY_EMAIL: 'otro@example.com' });
    post(validAppointment(), fake);
    expect(fake.mails[0]!.to).toBe('otro@example.com');
  });

  it('escapa el HTML que escriba el cliente', () => {
    const fake = fakeDeps();
    post(validAppointment({ message: '<script>alert(1)</script>' }), fake);
    expect(fake.mails[0]!.htmlBody).toContain('&lt;script&gt;');
    expect(fake.mails[0]!.htmlBody).not.toContain('<script>');
  });

  it('ignora en silencio a los robots (campo trampa o envío demasiado rápido)', () => {
    for (const bot of [{ website: 'http://spam' }, { elapsedMs: 500 }]) {
      const fake = fakeDeps();
      expect(post(validAppointment(bot), fake)).toEqual({ ok: true });
      expect(fake.mails).toHaveLength(0);
    }
  });

  it('rechaza solicitudes no válidas sin enviar nada', () => {
    const fake = fakeDeps();
    const result = post(validAppointment({ phone: '12', privacy: false, services: [] }), fake);
    expect(result.ok).toBe(false);
    expect(result.errors).toEqual({ phone: 'phone', privacy: 'required', services: 'required' });
    expect(fake.mails).toHaveLength(0);
  });

  it('rechaza una cita el viernes por la tarde', () => {
    const fake = fakeDeps();
    const result = post(validAppointment({ date: '2027-01-08', slot: 'afternoon' }), fake);
    expect(result).toMatchObject({ ok: false, errors: { slot: 'closedSlot' } });
    expect(post(validAppointment({ date: '2027-01-08', slot: 'morning' }), fakeDeps()).ok).toBe(true);
    expect(fake.mails).toHaveLength(0);
  });

  it('rechaza un JSON roto', () => {
    expect(gs.handleSubmission_('{roto', fakeDeps().deps)).toEqual({ ok: false, error: 'invalid_json' });
  });

  it('limita los envíos por teléfono y hora', () => {
    const fake = fakeDeps();
    const results = Array.from({ length: 6 }, () => post(validAppointment(), fake));
    expect(results.slice(0, 5).every((r) => r.ok)).toBe(true);
    expect(results[5]).toEqual({ ok: false, error: 'rate_limited' });
  });

  it('falla si no se puede enviar el correo al taller', () => {
    const fake = fakeDeps();
    fake.deps.mailApp.sendEmail = () => {
      throw new Error('cuota agotada');
    };
    expect(post(validAppointment(), fake)).toEqual({ ok: false, error: 'delivery_failed' });
  });

  it('GET devuelve la versión', () => {
    const outputs: string[] = [];
    const withServices = loadAppsScript({
      ContentService: {
        MimeType: { JSON: 'json' },
        createTextOutput: (text: string) => {
          outputs.push(text);
          return { setMimeType: () => text };
        },
      },
    });
    withServices.doGet();
    expect(JSON.parse(outputs[0]!)).toEqual({ ok: true, version: gs.VERSION });
  });
});

describe('Apps Script: Trello (preparado, apagado por defecto)', () => {
  const TRELLO = { TRELLO_KEY: 'k', TRELLO_TOKEN: 't', TRELLO_LIST_ID: 'lista-general' };

  it('está apagado si no hay claves', () => {
    const fake = fakeDeps();
    expect(post(validAppointment(), fake).delivered).not.toContain('trello');
    expect(fake.fetches).toHaveLength(0);
  });

  it('crea una tarjeta con título, descripción y fecha cuando hay claves', () => {
    const fake = fakeDeps(TRELLO);
    expect(post(validAppointment(), fake).delivered).toContain('trello');
    const { url, options } = fake.fetches[0]!;
    expect(url).toBe('https://api.trello.com/1/cards?key=k&token=t');
    const card = JSON.parse(options.payload);
    expect(card).toMatchObject({
      idList: 'lista-general',
      name: 'Cita · Ana García · 1234ABC · 21/12/2026',
      due: '2026-12-21T08:00:00.000Z',
      pos: 'top',
    });
    expect(card.desc).toContain('**Teléfono:** 600123456');
  });

  it('usa la lista de cada tipo de solicitud si está configurada', () => {
    const fake = fakeDeps({ ...TRELLO, TRELLO_LIST_ID_QUOTE: 'lista-presupuestos' });
    post(
      validAppointment({ kind: 'quote', date: '', slot: '', message: 'Cambio de embrague', plate: '' }),
      fake,
    );
    expect(JSON.parse(fake.fetches[0]!.options.payload).idList).toBe('lista-presupuestos');
  });

  it('si Trello falla, el correo sale igual y se registra el error', () => {
    const fake = fakeDeps(TRELLO, 500);
    const result = post(validAppointment(), fake);
    expect(result).toEqual({ ok: true, delivered: ['email', 'ack'] });
    expect(fake.logs[0]!).toContain('Trello respondió 500');
  });
});
