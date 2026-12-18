import { describe, expect, it } from 'vitest';
import { addDays, daysBetween, formatSpanishDate, isoWeekday, parseIsoDate, toIsoDate } from '../../src/lib/forms/dates.ts';

describe('fechas de calendario', () => {
  it('parseIsoDate acepta solo fechas reales', () => {
    expect(parseIsoDate('2024-02-29')).toBe(Date.UTC(2024, 1, 29));
    expect(parseIsoDate('2026-02-29')).toBeNull();
    expect(parseIsoDate('2026-13-01')).toBeNull();
    expect(parseIsoDate('21/12/2026')).toBeNull();
  });

  it('suma días cruzando meses y años', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30'); // cambio de hora en España
    expect(() => addDays('x', 1)).toThrow(RangeError);
  });

  it('cuenta días entre fechas', () => {
    expect(daysBetween('2026-12-18', '2026-12-21')).toBe(3);
    expect(daysBetween('2026-12-21', '2026-12-18')).toBe(-3);
  });

  it('día de la semana ISO (lunes = 1, domingo = 7)', () => {
    expect(isoWeekday('2026-12-21')).toBe(1);
    expect(isoWeekday('2026-12-20')).toBe(7);
  });

  it('formatos', () => {
    expect(toIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(formatSpanishDate('2026-12-21')).toBe('21/12/2026');
  });
});
