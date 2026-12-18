/**
 * «Abierto ahora / Cerrado · abre el lunes a las 8:00», calculado con el horario
 * de src/config/business.ts y la hora de Madrid. No conoce los festivos.
 */

export interface OpeningHours {
  /** Días de apertura: 1 = lunes … 7 = domingo. */
  days: readonly number[];
  /** Tramos de cada día, en orden, con horas "HH:MM". */
  ranges: readonly { opens: string; closes: string }[];
}

/** Hora de pared en el taller. */
export interface WallClock {
  weekday: number;
  minutes: number;
}

export type OpeningStatus =
  | { open: true; closesAt: string }
  | { open: false; opensAt: string; daysAhead: number; weekday: number };

export interface StatusTexts {
  open: string;
  closed: string;
  closesAt: string;
  opensAt: string;
  today: string;
  tomorrow: string;
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const toMinutes = (time: string): number => {
  const [h, m] = time.split(':').map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

/** Día de la semana y minutos del día en una zona horaria (por defecto, la del taller). */
export function wallClock(date: Date, timeZone = 'Europe/Madrid'): WallClock {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return {
    weekday: WEEKDAYS.indexOf(get('weekday')) + 1,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

export function openingStatus(clock: WallClock, hours: OpeningHours): OpeningStatus {
  if (hours.days.includes(clock.weekday)) {
    const current = hours.ranges.find((r) => clock.minutes >= toMinutes(r.opens) && clock.minutes < toMinutes(r.closes));
    if (current) return { open: true, closesAt: current.closes };
  }
  for (let daysAhead = 0; daysAhead <= 7; daysAhead++) {
    const weekday = ((clock.weekday - 1 + daysAhead) % 7) + 1;
    if (!hours.days.includes(weekday)) continue;
    const next = hours.ranges.find((r) => daysAhead > 0 || toMinutes(r.opens) > clock.minutes);
    if (next) return { open: false, opensAt: next.opens, daysAhead, weekday };
  }
  throw new Error('El horario no tiene ningún día de apertura');
}

/** Nombre del día de la semana en un idioma (1 = lunes). */
export function weekdayName(weekday: number, locale: string): string {
  // 5 de enero de 2026 fue lunes.
  const date = new Date(Date.UTC(2026, 0, 4 + weekday));
  return new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(date);
}

/** Textos para mostrar: «Abierto ahora» + «Cierra a las 14:00». */
export function describeStatus(
  status: OpeningStatus,
  texts: StatusTexts,
  locale: string,
): { label: string; detail: string } {
  if (status.open) return { label: texts.open, detail: texts.closesAt.replace('{time}', status.closesAt) };
  const day =
    status.daysAhead === 0
      ? texts.today
      : status.daysAhead === 1
        ? texts.tomorrow
        : weekdayName(status.weekday, locale);
  return { label: texts.closed, detail: texts.opensAt.replace('{day}', day).replace('{time}', status.opensAt) };
}
