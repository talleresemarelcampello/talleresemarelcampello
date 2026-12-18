# 0006. Ningún tercero sin consentimiento; todo autoalojado

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

La LSSI (art. 22.2) y la guía de cookies de la AEPD exigen consentimiento previo para
cookies que no son técnicas. La web anterior ya bloqueaba Google Maps hasta aceptar.

## Decisión

- **Nada de terceros al cargar la página**: ni Google Fonts, ni Font Awesome, ni
  analítica, ni CDN. La fuente Inter y los iconos (SVG propios) se sirven desde la web.
- El mapa de Google usa `data-consent-src` y solo se carga al aceptar las cookies
  (`src/scripts/consent.ts`). Si se rechazan, se muestra un enlace a Google Maps.
- Cookies propias declaradas en `src/config/site.ts › COOKIES` y documentadas en la
  política de cookies: `cookieConsent` (1 año) y `lang_preference` (30 días).
- Proveedores que reciben datos en `src/config/business.ts › DATA_PROCESSORS`, que
  alimenta la política de privacidad.
- Formulario: casilla de privacidad obligatoria y sin marcar, y primera capa de
  información (responsable, finalidad, legitimación, destinatarios, derechos).
- Sin analítica. Si algún día se quiere, debe ser sin cookies (por ejemplo, Cloudflare
  Web Analytics) y con su propio ADR.

## Consecuencias

- `tests/build/privacy.test.ts` falla si una página carga algo de otro dominio, si un
  script crea una cookie no declarada o si falta un proveedor en la política.
- Activar Trello obliga a añadir Atlassian a `DATA_PROCESSORS` (ADR 0003).
