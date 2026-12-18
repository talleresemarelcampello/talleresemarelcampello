/**
 * Catálogo de servicios del taller. El orden es el de la web. Los textos de
 * cada servicio están en src/i18n/<idioma>.ts › services.items[id].
 */
export const SERVICE_IDS = [
  'maintenance',
  'mechanics',
  'electrical',
  'injection',
  'airCon',
  'preItv',
  'diagnosis',
  'tyres',
  'pickup',
] as const;

export type ServiceId = (typeof SERVICE_IDS)[number];

export type IconName =
  | 'oil'
  | 'wrench'
  | 'bolt'
  | 'engine'
  | 'snowflake'
  | 'clipboard'
  | 'laptop'
  | 'tyre'
  | 'truck';

export const SERVICE_ICONS: Record<ServiceId, IconName> = {
  maintenance: 'oil',
  mechanics: 'wrench',
  electrical: 'bolt',
  injection: 'engine',
  airCon: 'snowflake',
  preItv: 'clipboard',
  diagnosis: 'laptop',
  tyres: 'tyre',
  pickup: 'truck',
};
