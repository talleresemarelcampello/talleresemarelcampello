/**
 * Definición de los formularios de entrada: tipos, campos y reglas.
 *
 * Las mismas reglas están en apps-script/Validation.gs (el servidor no puede
 * fiarse del navegador). tests/apps-script/consistency.test.ts comprueba que
 * coinciden.
 */
import { SERVICE_IDS } from '../../config/services.ts';

export const FORM_KINDS = ['appointment', 'quote', 'enquiry'] as const;
export type FormKind = (typeof FORM_KINDS)[number];

export const SLOTS = ['morning', 'afternoon'] as const;
export type Slot = (typeof SLOTS)[number];

export const FIELD_NAMES = [
  'name',
  'phone',
  'email',
  'plate',
  'vehicle',
  'mileage',
  'services',
  'date',
  'slot',
  'pickup',
  'message',
  'privacy',
] as const;
export type FieldName = (typeof FIELD_NAMES)[number];

/** Campos que se muestran en cada tipo de formulario. */
export const VISIBLE_FIELDS: Record<FormKind, readonly FieldName[]> = {
  appointment: ['name', 'phone', 'email', 'plate', 'vehicle', 'services', 'date', 'slot', 'pickup', 'message', 'privacy'],
  quote: ['name', 'phone', 'email', 'plate', 'vehicle', 'mileage', 'services', 'message', 'privacy'],
  enquiry: ['name', 'phone', 'email', 'message', 'privacy'],
};

/** Campos obligatorios de cada tipo de formulario. */
export const REQUIRED_FIELDS: Record<FormKind, readonly FieldName[]> = {
  appointment: ['name', 'phone', 'plate', 'vehicle', 'services', 'date', 'slot', 'privacy'],
  quote: ['name', 'phone', 'vehicle', 'services', 'message', 'privacy'],
  enquiry: ['name', 'phone', 'message', 'privacy'],
};

/** Longitud máxima de los campos de texto. */
export const MAX_LENGTH = {
  name: 100,
  phone: 20,
  email: 254,
  plate: 12,
  vehicle: 100,
  mileage: 7,
  message: 2000,
} as const satisfies Partial<Record<FieldName, number>>;

export const ALLOWED_SERVICES = SERVICE_IDS;

export function isFormKind(value: unknown): value is FormKind {
  return typeof value === 'string' && (FORM_KINDS as readonly string[]).includes(value);
}

export function isVisible(kind: FormKind, field: FieldName): boolean {
  return VISIBLE_FIELDS[kind].includes(field);
}

export function isRequired(kind: FormKind, field: FieldName): boolean {
  return REQUIRED_FIELDS[kind].includes(field);
}
