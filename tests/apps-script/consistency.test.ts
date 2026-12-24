/** El navegador y el servidor deben aplicar las mismas reglas. */
import { describe, expect, it } from 'vitest';
import { SERVICE_IDS } from '../../src/config/services.ts';
import { FORMS } from '../../src/config/site.ts';
import { es } from '../../src/i18n/es.ts';
import { LOCALES } from '../../src/i18n/locales.ts';
import { FORM_KINDS, MAX_LENGTH, REQUIRED_FIELDS, SLOTS } from '../../src/lib/forms/fields.ts';
import { isSlotOpen } from '../../src/lib/forms/validation.ts';
import { loadAppsScript } from './load.ts';

const gs = loadAppsScript();
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));

describe('Apps Script y web usan las mismas reglas', () => {
  it('tipos, obligatorios, longitudes, servicios, franjas e idiomas', () => {
    const rules = plain(gs.FORM_RULES);
    expect(rules.kinds).toEqual([...FORM_KINDS]);
    expect(rules.required).toEqual(plain(REQUIRED_FIELDS));
    expect(rules.maxLength).toEqual(plain(MAX_LENGTH));
    expect(rules.services).toEqual([...SERVICE_IDS]);
    expect(rules.slots).toEqual([...SLOTS]);
    expect(rules.langs).toEqual([...LOCALES]);
    expect(rules.minElapsedMs).toBe(FORMS.minFillSeconds * 1000);
  });

  it('franjas cerradas de lunes a viernes', () => {
    for (const weekday of [1, 2, 3, 4, 5]) {
      const closed = SLOTS.filter((slot) => !isSlotOpen(slot, weekday));
      expect(plain(gs.FORM_RULES.closedSlots)[weekday] ?? []).toEqual(closed);
    }
  });

  it('los nombres de servicio del correo son los de la web en castellano', () => {
    for (const id of SERVICE_IDS) expect(gs.SERVICE_LABEL[id]).toBe(es.services.items[id].title);
  });

  it('hay acuse de recibo para cada idioma', () => {
    expect(Object.keys(plain(gs.ACK)).sort()).toEqual([...LOCALES].sort());
  });

  it('VERSION tiene formato semántico', () => {
    expect(gs.VERSION).toMatch(/^\d+\.\d+\.\d+$/);
  });
});
