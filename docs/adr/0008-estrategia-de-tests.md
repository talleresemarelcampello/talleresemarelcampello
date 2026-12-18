# 0008. Estrategia de tests

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

Se quiere poder cambiar la web con seguridad, también desde agentes de código, y que
nada roto llegue a producción.

## Decisión

Cuatro niveles, todos en la CI (`.github/workflows/ci.yml`):

| Nivel | Herramienta | Dónde | Qué cubre |
|---|---|---|---|
| Unitarios | Vitest | `tests/unit/` | Validación, fechas, campos, envío (con `fetch` simulado), cookies, idiomas, SEO, sitemap |
| Apps Script | Vitest + `node:vm` | `tests/apps-script/` | Carga los `.gs` con dobles de MailApp, UrlFetchApp, etc.: correo, acuse, antispam, límite, Trello; y que sus reglas coinciden con las de la web |
| Web construida | Vitest + jsdom | `tests/build/` | Sobre `dist/`: un h1, títulos, canónicas, hreflang, enlaces rotos, alt de imágenes, etiquetas de campos, terceros sin consentimiento, cookies documentadas, textos legales, redirecciones |
| End-to-end | Playwright (Chromium escritorio y Pixel 7) | `tests/e2e/` | Portadas en 5 idiomas, menú, selector y sugerencia de idioma, cookies y mapa, formulario completo (tipos, errores, envío, fallo, antispam, preselección), páginas legales, redirecciones, 404 y accesibilidad con axe |

Reglas:

- Los tests end-to-end bloquean cualquier petición a otro dominio: nunca envían
  correos reales; FormSubmit se simula.
- El reloj del navegador se fija (viernes 18/12/2026) para que las fechas sean estables.
- Toda funcionalidad nueva lleva su test. Nunca se desactiva un test para poner la CI en verde.

## Consecuencias

- `npm run test:all` ejecuta todo en local (~2 minutos).
- No hay test automático contra el Apps Script desplegado (enviaría correos reales).
  Tras desplegarlo, ejecutar `sendTestSubmission` desde el editor (`apps-script/README.md`).
