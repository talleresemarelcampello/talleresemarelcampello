import { describe, expect, it } from 'vitest';
import { BUSINESS } from '../../src/config/business.ts';
import { getDictionary } from '../../src/i18n/index.ts';
import { describeStatus, openingStatus, wallClock, weekdayName } from '../../src/lib/opening.ts';

const HOURS = BUSINESS.openingHours;
const at = (weekday: number, hh: number, mm = 0) => ({ weekday, minutes: hh * 60 + mm });

describe('hora del taller', () => {
  it('convierte a la hora de Madrid (invierno y verano)', () => {
    expect(wallClock(new Date('2026-12-18T09:30:00Z'))).toEqual({ weekday: 5, minutes: 10 * 60 + 30 });
    expect(wallClock(new Date('2026-07-06T22:15:00Z'))).toEqual({ weekday: 2, minutes: 15 });
  });
});

describe('abierto o cerrado', () => {
  it.each([
    [at(1, 8, 30), { open: true, closesAt: '13:30' }],
    [at(3, 13, 29), { open: true, closesAt: '13:30' }],
    [at(3, 13, 30), { open: false, opensAt: '16:00', daysAhead: 0, weekday: 3 }],
    [at(4, 19, 14), { open: true, closesAt: '19:15' }],
    [at(4, 19, 15), { open: false, opensAt: '08:00', daysAhead: 1, weekday: 5 }],
    [at(5, 8), { open: true, closesAt: '15:00' }],
    [at(5, 14, 59), { open: true, closesAt: '15:00' }],
    [at(5, 15), { open: false, opensAt: '08:30', daysAhead: 3, weekday: 1 }],
    [at(6, 11), { open: false, opensAt: '08:30', daysAhead: 2, weekday: 1 }],
    [at(2, 8, 15), { open: false, opensAt: '08:30', daysAhead: 0, weekday: 2 }],
    [at(2, 21), { open: false, opensAt: '08:30', daysAhead: 1, weekday: 3 }],
  ])('%j → %j', (clock, expected) => {
    expect(openingStatus(clock, HOURS)).toEqual(expected);
  });

  it('falla si el horario no tiene días', () => {
    expect(() => openingStatus(at(1, 9), [])).toThrow();
  });
});

describe('textos', () => {
  const es = getDictionary('es').status;

  it('abierto: hora de cierre', () => {
    expect(describeStatus({ open: true, closesAt: '14:00' }, es, 'es-ES')).toEqual({
      label: 'Abierto ahora',
      detail: 'Cierra a las 14:00',
    });
  });

  it('cerrado: hoy, mañana o el día de la semana en el idioma de la página', () => {
    const closed = (daysAhead: number, weekday: number) => ({ open: false as const, opensAt: '08:00', daysAhead, weekday });
    expect(describeStatus(closed(0, 2), es, 'es-ES').detail).toBe('Abre hoy a las 08:00');
    expect(describeStatus(closed(1, 2), es, 'es-ES').detail).toBe('Abre mañana a las 08:00');
    expect(describeStatus(closed(3, 1), es, 'es-ES').detail).toBe('Abre lunes a las 08:00');
    expect(describeStatus(closed(3, 1), getDictionary('de').status, 'de').detail).toBe('Öffnet Montag um 08:00');
  });

  it('weekdayName', () => {
    expect(weekdayName(7, 'en')).toBe('Sunday');
  });
});
