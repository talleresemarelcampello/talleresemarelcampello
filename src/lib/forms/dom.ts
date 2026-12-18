/** Convenciones compartidas entre el HTML del formulario y su script. */
import type { FieldName, FormKind } from './fields.ts';

/** Tipo de formulario que se muestra al cargar la página. */
export const INITIAL_KIND: FormKind = 'appointment';

export function fieldIds(name: FieldName) {
  return {
    input: `f-${name}`,
    hint: `f-${name}-hint`,
    error: `f-${name}-error`,
  };
}
