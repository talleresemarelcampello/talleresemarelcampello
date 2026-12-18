/**
 * Fechas "de calendario" (AAAA-MM-DD) sin zona horaria: el día que elige el
 * cliente es el mismo en su navegador, en el correo y en Trello.
 */

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Convierte "2026-12-21" en milisegundos UTC, o null si no es una fecha real. */
export function parseIsoDate(value: string): number | null {
  const match = ISO_DATE.exec(value);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const time = Date.UTC(year, month - 1, day);
  const check = new Date(time);
  const isRealDate =
    check.getUTCFullYear() === year && check.getUTCMonth() === month - 1 && check.getUTCDate() === day;
  return isRealDate ? time : null;
}

/** Fecha local de un Date como "AAAA-MM-DD" (para el atributo min del input). */
export function toIsoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function addDays(isoDate: string, days: number): string {
  const time = parseIsoDate(isoDate);
  if (time === null) throw new RangeError(`Fecha no válida: ${isoDate}`);
  return new Date(time + days * DAY_MS).toISOString().slice(0, 10);
}

/** Días entre dos fechas ISO (b - a). */
export function daysBetween(a: string, b: string): number {
  const ta = parseIsoDate(a);
  const tb = parseIsoDate(b);
  if (ta === null || tb === null) throw new RangeError('Fecha no válida');
  return Math.round((tb - ta) / DAY_MS);
}

/** Día de la semana ISO: 1 = lunes … 7 = domingo. */
export function isoWeekday(isoDate: string): number {
  const time = parseIsoDate(isoDate);
  if (time === null) throw new RangeError(`Fecha no válida: ${isoDate}`);
  return new Date(time).getUTCDay() || 7;
}

/** "2026-12-21" → "21/12/2026". */
export function formatSpanishDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}
