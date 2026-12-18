/**
 * Cómo se presenta una solicitud a quien la recibe en el taller: asunto y
 * campos con etiquetas en castellano (el taller trabaja en castellano, sea
 * cual sea el idioma del cliente).
 */
import { es } from '../../i18n/es.ts';
import { LANGUAGE_NAMES } from '../../i18n/locales.ts';
import { formatSpanishDate } from './dates.ts';
import type { FormKind } from './fields.ts';
import type { Submission } from './validation.ts';

const KIND_LABEL: Record<FormKind, string> = {
  appointment: 'Cita',
  quote: 'Presupuesto',
  enquiry: 'Consulta',
};

/** "Cita · Ana García · 1234ABC · 21/12/2026" */
export function buildSubject(submission: Submission): string {
  const parts = [KIND_LABEL[submission.kind], submission.name];
  if (submission.plate) parts.push(submission.plate);
  else if (submission.vehicle) parts.push(submission.vehicle);
  if (submission.date) parts.push(formatSpanishDate(submission.date));
  return parts.join(' · ');
}

/** Campos legibles, en orden, sin los vacíos: [["Nombre", "Ana"], …]. */
export function describeSubmission(submission: Submission): [label: string, value: string][] {
  const services = submission.services.map((id) => es.services.items[id].title).join(', ');
  const rows: [string, string][] = [
    ['Tipo', KIND_LABEL[submission.kind]],
    ['Nombre', submission.name],
    ['Teléfono', submission.phone],
    ['Correo', submission.email],
    ['Matrícula', submission.plate],
    ['Vehículo', submission.vehicle],
    ['Kilómetros', submission.mileage],
    ['Servicios', services],
    ['Día preferido', submission.date ? formatSpanishDate(submission.date) : ''],
    ['Franja', submission.slot ? es.form.fields.slots[submission.slot] : ''],
    ['Recogida del vehículo', submission.pickup ? 'Sí' : ''],
    ['Mensaje', submission.message],
    ['Idioma del cliente', LANGUAGE_NAMES[submission.lang]],
  ];
  return rows.filter(([, value]) => value !== '');
}
