# 0004. Publicar en GitHub Pages con GitHub Actions

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

Antes GitHub Pages construía la web con Jekyll directamente desde `master`. Con
Astro (ADR 0001) la web se construye con Node, así que GitHub Pages ya no puede
generarla por sí solo.

## Decisión

- `.github/workflows/ci.yml` ejecuta en cada PR y en `master`: tipos, estilo, tests
  unitarios y del Apps Script, construcción, tests sobre la web construida y tests
  end-to-end en Chromium (escritorio y móvil).
- En `master`, si todo pasa, publica `dist/` con `actions/deploy-pages`.
- El dominio se mantiene con `public/CNAME` (`talleresemarelcampello.es`).

**Paso manual (una vez):** en GitHub › Settings › Pages › Build and deployment ›
Source, elegir **GitHub Actions**. Hay que hacerlo al fusionar el PR de la nueva web;
si no, GitHub intentaría construir el repositorio con Jekyll.

## Consecuencias

- Nada se publica si un test falla.
- Se pierde el «editar en GitHub y se publica solo» sin tests, a cambio de seguridad.
- Para volver atrás: revertir el PR y volver a poner Source en «Deploy from a branch».
