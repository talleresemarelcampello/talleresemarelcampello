import { describe, expect, it } from 'vitest';
import {
  checkAppointmentDate,
  isValidEmail,
  isValidPhone,
  isValidPlate,
  normalizePhone,
  normalizePlate,
  validateSubmission,
  type RawSubmission,
} from '../../src/lib/forms/validation.ts';

// Viernes 18/12/2026. El lunes siguiente es el 21.
const TODAY = '2026-12-18';

const appointment = (overrides: Partial<RawSubmission> = {}): RawSubmission => ({
  kind: 'appointment',
  lang: 'en',
  name: '  Ana García ',
  phone: '600 12 34 56',
  email: 'Ana@Example.com',
  plate: '1234 abc',
  vehicle: 'Seat León',
  services: ['maintenance', 'tyres', 'tyres', 'hackeado'],
  date: '2026-12-21',
  slot: 'morning',
  pickup: true,
  message: '',
  privacy: true,
  ...overrides,
});

describe('normalización', () => {
  it('teléfonos', () => {
    expect(normalizePhone('965 63-03.31')).toBe('965630331');
    expect(normalizePhone('0034 600 123 456')).toBe('+34600123456');
    expect(normalizePhone('(+49) 151 2345678')).toBe('+491512345678');
  });

  it('matrículas', () => {
    expect(normalizePlate('1234 abc')).toBe('1234ABC');
    expect(normalizePlate('a-1234-bc')).toBe('A1234BC');
  });
});

describe('comprobaciones de formato', () => {
  it.each([
    ['600123456', true],
    ['+44 7700 900123', true],
    ['12345', false],
    ['telefono', false],
  ])('teléfono %s → %s', (value, ok) => expect(isValidPhone(value)).toBe(ok));

  it.each([
    ['ana@example.com', true],
    ['ana@example', false],
    ['ana example.com', false],
  ])('correo %s → %s', (value, ok) => expect(isValidEmail(value)).toBe(ok));

  it.each([
    ['1234ABC', true],
    ['A-1234-BC', true],
    ['B 12', false],
    ['1234-ÑÑÑ', false],
  ])('matrícula %s → %s', (value, ok) => expect(isValidPlate(value)).toBe(ok));
});

describe('día de la cita', () => {
  it.each([
    ['2026-12-21', null], // lunes
    ['2026-12-18', 'tooSoon'], // hoy
    ['2026-12-17', 'tooSoon'], // ayer
    ['2026-12-19', 'closedDay'], // sábado
    ['2026-12-20', 'closedDay'], // domingo
    ['2027-03-18', null], // jueves, día 90: último permitido
    ['2027-03-19', 'tooFar'], // día 91
    ['2026-02-30', 'date'],
    ['mañana', 'date'],
  ])('%s → %s', (date, expected) => {
    expect(checkAppointmentDate(date, TODAY)).toBe(expected);
  });
});

describe('validateSubmission', () => {
  it('acepta una cita válida y la normaliza', () => {
    const result = validateSubmission(appointment(), TODAY);
    expect(result).toEqual({
      ok: true,
      submission: {
        kind: 'appointment',
        lang: 'en',
        name: 'Ana García',
        phone: '600123456',
        email: 'ana@example.com',
        plate: '1234ABC',
        vehicle: 'Seat León',
        mileage: '',
        services: ['maintenance', 'tyres'],
        date: '2026-12-21',
        slot: 'morning',
        pickup: true,
        message: '',
      },
    });
  });

  it('exige los campos obligatorios de cada tipo', () => {
    const empty = { privacy: false };
    expect(validateSubmission({ kind: 'appointment', ...empty }, TODAY)).toEqual({
      ok: false,
      errors: {
        name: 'required',
        phone: 'required',
        plate: 'required',
        vehicle: 'required',
        services: 'required',
        date: 'required',
        slot: 'required',
        privacy: 'privacy',
      },
    });
    expect(validateSubmission({ kind: 'quote', ...empty }, TODAY)).toMatchObject({
      ok: false,
      errors: { name: 'required', phone: 'required', vehicle: 'required', services: 'required', message: 'required' },
    });
    expect(validateSubmission({ kind: 'enquiry', ...empty }, TODAY)).toEqual({
      ok: false,
      errors: { name: 'required', phone: 'required', message: 'required', privacy: 'privacy' },
    });
  });

  it('los viernes solo admite la mañana', () => {
    const friday = '2027-01-08';
    expect(validateSubmission(appointment({ date: friday, slot: 'morning' }), TODAY).ok).toBe(true);
    expect(validateSubmission(appointment({ date: friday, slot: 'afternoon' }), TODAY)).toEqual({
      ok: false,
      errors: { slot: 'closedSlot' },
    });
    expect(validateSubmission(appointment({ date: '2027-01-07', slot: 'afternoon' }), TODAY).ok).toBe(true);
  });

  it('el correo es opcional, pero si se escribe debe ser válido', () => {
    expect(validateSubmission(appointment({ email: '' }), TODAY).ok).toBe(true);
    expect(validateSubmission(appointment({ email: 'ana@' }), TODAY)).toEqual({
      ok: false,
      errors: { email: 'email' },
    });
  });

  it('descarta los campos que no corresponden al tipo de solicitud', () => {
    const result = validateSubmission(
      { kind: 'enquiry', name: 'Ana', phone: '600123456', message: 'Hola', plate: 'X', date: '1999-01-01', privacy: true },
      TODAY,
    );
    expect(result.ok && result.submission).toMatchObject({ plate: '', date: '', services: [], pickup: false });
  });

  it('rechaza textos demasiado largos y kilómetros no numéricos', () => {
    const result = validateSubmission(
      { kind: 'quote', name: 'Ana', phone: '600123456', vehicle: 'x'.repeat(101), services: ['tyres'], mileage: '12k', message: 'Hola', privacy: true },
      TODAY,
    );
    expect(result).toEqual({ ok: false, errors: { vehicle: 'tooLong', mileage: 'mileage' } });
  });

  it('acepta kilómetros con puntos de miles', () => {
    const result = validateSubmission(
      { kind: 'quote', name: 'Ana', phone: '600123456', vehicle: 'León', services: 'tyres', mileage: '120.000', message: 'Hola', privacy: true },
      TODAY,
    );
    expect(result.ok && result.submission.mileage).toBe('120000');
  });

  it('usa valores seguros ante datos inesperados', () => {
    const result = validateSubmission({ kind: 'hack', lang: 'xx', name: 'Ana', phone: '600123456', message: 'Hola', privacy: 'on' }, TODAY);
    expect(result.ok && result.submission).toMatchObject({ kind: 'enquiry', lang: 'es' });
  });
});
