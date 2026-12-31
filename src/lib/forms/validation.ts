/**
 * Validación de los formularios de entrada. Funciones puras: no tocan el DOM,
 * así que se prueban con tests unitarios (tests/unit/validation.test.ts).
 */
import { BUSINESS } from '../../config/business.ts';
import { FORMS } from '../../config/site.ts';
import type { ServiceId } from '../../config/services.ts';
import { DEFAULT_LOCALE, isLocale, type Locale } from '../../i18n/locales.ts';
import { rangesFor } from '../opening.ts';
import { addDays, daysBetween, isoWeekday, parseIsoDate } from './dates.ts';
import {
  ALLOWED_SERVICES,
  FIELD_NAMES,
  MAX_LENGTH,
  SLOTS,
  isFormKind,
  isRequired,
  isVisible,
  type FieldName,
  type FormKind,
  type Slot,
} from './fields.ts';

export type ErrorCode =
  | 'required'
  | 'email'
  | 'phone'
  | 'plate'
  | 'mileage'
  | 'date'
  | 'closedDay'
  | 'closedSlot'
  | 'tooSoon'
  | 'tooFar'
  | 'tooLong'
  | 'privacy';

export type FieldErrors = Partial<Record<FieldName, ErrorCode>>;

/** Lo que llega del formulario, sin validar. */
export interface RawSubmission {
  kind?: unknown;
  lang?: unknown;
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  plate?: unknown;
  vehicle?: unknown;
  mileage?: unknown;
  services?: unknown;
  date?: unknown;
  slot?: unknown;
  pickup?: unknown;
  message?: unknown;
  privacy?: unknown;
}

/** Solicitud validada y normalizada, lista para enviar. */
export interface Submission {
  kind: FormKind;
  lang: Locale;
  name: string;
  phone: string;
  email: string;
  plate: string;
  vehicle: string;
  mileage: string;
  services: ServiceId[];
  date: string;
  slot: Slot | '';
  pickup: boolean;
  message: string;
}

export type ValidationResult =
  | { ok: true; submission: Submission }
  | { ok: false; errors: FieldErrors };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?\d{9,15}$/;
const PLATE = /^[A-Z0-9]{4,10}$/;
const DIGITS = /^\d+$/;

const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');
const bool = (value: unknown): boolean => value === true || value === 'on' || value === 'true';

/** Quita espacios, puntos, guiones y paréntesis: "965 63-03.31" → "965630331". */
export function normalizePhone(value: string): string {
  return value.replace(/[\s.\-()]/g, '').replace(/^00/, '+');
}

/** "1234 abc" o "A-1234-BC" → "1234ABC" / "A1234BC". */
export function normalizePlate(value: string): string {
  return value.toUpperCase().replace(/[\s-]/g, '');
}

export function isValidEmail(value: string): boolean {
  return value.length <= MAX_LENGTH.email && EMAIL.test(value);
}

export function isValidPhone(value: string): boolean {
  return PHONE.test(normalizePhone(value));
}

export function isValidPlate(value: string): boolean {
  return PLATE.test(normalizePlate(value));
}

/**
 * Comprueba el día pedido para una cita: a partir de mañana, en día de
 * apertura y dentro del plazo máximo. `today` es la fecha local AAAA-MM-DD.
 */
export function checkAppointmentDate(date: string, today: string): ErrorCode | null {
  if (parseIsoDate(date) === null) return 'date';
  if (daysBetween(today, date) < 1) return 'tooSoon';
  if (date > addDays(today, FORMS.maxDaysAhead)) return 'tooFar';
  if (rangesFor(isoWeekday(date), BUSINESS.openingHours).length === 0) return 'closedDay';
  return null;
}

/** ¿Abre el taller en esa franja ese día de la semana? (Los viernes no hay tarde.) */
export function isSlotOpen(slot: Slot, weekday: number): boolean {
  return rangesFor(weekday, BUSINESS.openingHours).some((r) => (r.opens < '12:00' ? 'morning' : 'afternoon') === slot);
}

function servicesFrom(value: unknown): ServiceId[] {
  const list = Array.isArray(value) ? value : typeof value === 'string' && value ? [value] : [];
  const allowed: readonly string[] = ALLOWED_SERVICES;
  return [...new Set(list.filter((s): s is ServiceId => typeof s === 'string' && allowed.includes(s)))];
}

/** Valida una solicitud. `today` es la fecha local AAAA-MM-DD del navegador. */
export function validateSubmission(raw: RawSubmission, today: string): ValidationResult {
  const kind: FormKind = isFormKind(raw.kind) ? raw.kind : 'enquiry';
  const langValue = text(raw.lang);
  const shown = (field: FieldName) => isVisible(kind, field);

  const submission: Submission = {
    kind,
    lang: isLocale(langValue) ? langValue : DEFAULT_LOCALE,
    name: text(raw.name),
    phone: normalizePhone(text(raw.phone)),
    email: text(raw.email).toLowerCase(),
    plate: shown('plate') ? normalizePlate(text(raw.plate)) : '',
    vehicle: shown('vehicle') ? text(raw.vehicle) : '',
    mileage: shown('mileage') ? text(raw.mileage).replace(/[.\s]/g, '') : '',
    services: shown('services') ? servicesFrom(raw.services) : [],
    date: shown('date') ? text(raw.date) : '',
    slot: shown('slot') && (SLOTS as readonly string[]).includes(text(raw.slot)) ? (text(raw.slot) as Slot) : '',
    pickup: shown('pickup') && bool(raw.pickup),
    message: text(raw.message),
  };

  const errors: FieldErrors = {};
  const isEmpty = (field: FieldName): boolean => {
    if (field === 'services') return submission.services.length === 0;
    if (field === 'privacy') return !bool(raw.privacy);
    if (field === 'pickup') return false;
    return submission[field] === '';
  };

  for (const field of FIELD_NAMES) {
    if (isRequired(kind, field) && isEmpty(field)) {
      errors[field] = field === 'privacy' ? 'privacy' : 'required';
    }
  }

  for (const [field, max] of Object.entries(MAX_LENGTH) as [keyof typeof MAX_LENGTH, number][]) {
    if (!errors[field] && submission[field].length > max) errors[field] = 'tooLong';
  }

  const check = (field: FieldName, ok: boolean, code: ErrorCode) => {
    if (!errors[field] && submission[field as keyof Submission] !== '' && !ok) errors[field] = code;
  };
  check('email', isValidEmail(submission.email), 'email');
  check('phone', isValidPhone(submission.phone), 'phone');
  check('plate', isValidPlate(submission.plate), 'plate');
  check('mileage', DIGITS.test(submission.mileage), 'mileage');
  if (!errors.date && submission.date !== '') {
    const dateError = checkAppointmentDate(submission.date, today);
    if (dateError) errors.date = dateError;
    else if (submission.slot && !isSlotOpen(submission.slot, isoWeekday(submission.date))) errors.slot = 'closedSlot';
  }

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, submission };
}
