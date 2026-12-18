# 0001. Rehacer la web con Astro y TypeScript

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

La web estaba hecha con Jekyll y la plantilla remota `raviriley/agency-jekyll-theme`
(Bootstrap 4, jQuery, Font Awesome). Problemas:

- El diseño dependía de una plantilla genérica difícil de modificar sin pelearse con ella.
- GitHub Pages construía con sus propias versiones de Jekyll, distintas de las del `Gemfile`.
- La plantilla se descargaba de GitHub en cada construcción.
- No había forma razonable de probar el JavaScript del navegador (formulario, cookies).
- Se quieren formularios de entrada más ricos (cita, presupuesto, consulta) con
  validación y, en el futuro, integración con Trello.

Restricciones: hosting gratuito, mismo dominio y URLs, cinco idiomas, sin backend
propio, que la pueda mantener una persona o un agente sin aprender mucho.

## Decisión

Generar la web estática con **[Astro](https://astro.build) 7** y **TypeScript estricto**:

- `src/pages/` → páginas; `src/components/` → una sección por componente `.astro`;
  `src/layouts/` → estructura común.
- Lógica de negocio en `src/lib/` (funciones puras, sin DOM) y la conexión con el
  DOM en `src/scripts/`. Así la lógica se prueba con tests unitarios rápidos.
- Datos de la empresa en `src/config/business.ts` y textos en `src/i18n/`.
- CSS propio con variables (sin Bootstrap ni Tailwind), estilos de cada sección en su componente.
- Imágenes optimizadas por Astro (WebP, varios tamaños); fuente Inter autoalojada.
- `build.format: 'preserve'` para conservar las URLs públicas (`/aviso-legal.html`, `/en/`).

## Alternativas consideradas

- **Seguir con Jekyll** sin plantilla: menos cambios, pero sin tipos, con Ruby y sin
  forma cómoda de probar el JavaScript.
- **Script propio en Python + Jinja** (como en el proyecto Beniweb): muy ligero, pero
  hay que mantener el generador; Astro da lo mismo (HTML estático, cero JS por defecto)
  con documentación, comunidad e imágenes optimizadas de serie.
- **Next.js / Nuxt**: pensados para aplicaciones; para una web de 5 páginas añaden
  JavaScript y complejidad que no hacen falta.
- **WordPress o Wix**: coste mensual, mantenimiento de plugins y peor rendimiento.

## Consecuencias

- La web pasa a ser HTML estático con muy poco JavaScript (solo formulario, menú y cookies).
- Hay que construirla con Node (`npm run build`); GitHub Pages ya no la construye: lo hace
  GitHub Actions (ADR 0004).
- Errores de tipos o de textos que faltan en un idioma se detectan al compilar.
- Para deshacerlo, la versión Jekyll sigue en el historial de `master`.
