import { describe, expect, it } from 'vitest';
import { FORM_KINDS, REQUIRED_FIELDS, VISIBLE_FIELDS, isFormKind } from '../../src/lib/forms/fields.ts';

describe('definición de los formularios', () => {
  it.each(FORM_KINDS)('en "%s" todo campo obligatorio es visible', (kind) => {
    for (const field of REQUIRED_FIELDS[kind]) expect(VISIBLE_FIELDS[kind]).toContain(field);
  });

  it.each(FORM_KINDS)('en "%s" se piden siempre nombre, teléfono y privacidad', (kind) => {
    expect(REQUIRED_FIELDS[kind]).toEqual(expect.arrayContaining(['name', 'phone', 'privacy']));
  });

  it('la casilla de privacidad nunca es opcional y el correo nunca es obligatorio', () => {
    for (const kind of FORM_KINDS) {
      expect(REQUIRED_FIELDS[kind]).toContain('privacy');
      expect(REQUIRED_FIELDS[kind]).not.toContain('email');
    }
  });

  it('isFormKind', () => {
    expect(isFormKind('quote')).toBe(true);
    expect(isFormKind('other')).toBe(false);
    expect(isFormKind(undefined)).toBe(false);
  });
});
