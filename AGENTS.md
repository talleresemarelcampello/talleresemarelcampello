# AGENTS.md

Guía para agentes de código (y personas) que trabajen en este repositorio.

## Qué es

Web de **Talleres EMAR El Campello** (TALLERES EMAR EL CAMPELLO, S.L.U.), taller mecánico en El Campello (Alicante). Se publica en **https://talleresemarelcampello.es** con GitHub Pages desde la rama `master`.

- Generador: **Jekyll**, con la plantilla remota `raviriley/agency-jekyll-theme` (`remote_theme` en `_config.yml`).
- Idiomas: castellano (por defecto), inglés, alemán, francés y valenciano (`/`, `/en/`, `/de/`, `/fr/`, `/ca/`).
- No hay backend: el formulario de contacto se envía con FormSubmit al correo del taller.

## Estructura

| Ruta | Contenido |
|---|---|
| `_config.yml` | Configuración del sitio (URL, idiomas, ficheros excluidos de la web) |
| `_layouts/home.html` | Portada (layout propio; sustituye al de la plantilla) |
| `_layouts/redirect.html` | Redirección de URLs antiguas (`redirect_to:` en el front matter) |
| `_includes/head.html` | `<head>` común a portada y páginas interiores |
| `_includes/nav.html` | Menú y selector de idioma |
| `_includes/footer.html` | Pie con enlaces legales, botón de WhatsApp y banner de cookies |
| `_includes/contact-info.html` | Datos de contacto y mapa de la portada (etiquetas en `sitetext.<idioma>.contact.info`) |
| `_includes/cookie-banner.html` | Consentimiento de cookies; bloquea Google Maps hasta aceptar |
| `_data/sitetext.yml` | Textos de la portada en los 5 idiomas |
| `_data/navigation.yml` | Menú en los 5 idiomas |
| `_data/legal.yml` | **Datos legales de la empresa** y textos legales cortos traducidos |
| `aviso-legal.md`, `politica-privacidad.md`, `politica-cookies.md` | Textos legales (castellano, versión vinculante) |
| `assets/css/custom.css` | Estilos propios encima de la plantilla |
| `test/` | Tests (minitest + nokogiri) sobre la web construida |

Las páginas `en.md`, `de.md`, `fr.md` y `ca.md` solo eligen idioma (`locale`) y usan el layout `home`. `index.md` (castellano) además muestra una sugerencia de idioma no bloqueante según el idioma del navegador. No uses `alert`, `confirm` ni `prompt`.

## Comandos

```bash
bundle install                 # instala dependencias (Ruby 3.3)
bundle exec jekyll serve       # web en local en http://localhost:4000
bundle exec rake test          # construye la web en _site/ y ejecuta los tests
SITE_DIR=/ruta/al/site bundle exec rake test   # tests sobre una web ya construida
```

La CI (`.github/workflows/tests.yml`) ejecuta `bundle exec rake test` en cada PR y en `master`.

## Reglas del proyecto

1. **Todo cambio va por pull request** contra `master`. No hagas push directo a `master`.
2. **Autoría:** commits a nombre de `rcarrata <rcarratalasanchez@gmail.com>`. No añadas líneas `Co-Authored-By`, firmas ni menciones a herramientas de IA en commits, PRs o código.
3. **Idioma:** commits, PRs, comentarios del código y documentación en castellano.
4. **Datos de la empresa:** cámbialos solo en `_data/legal.yml`. Nunca inventes datos legales (CIF, Registro Mercantil, direcciones): si faltan, pregunta.
5. **Textos en varios idiomas:** si añades o cambias un texto visible, hazlo en los 5 idiomas (`_data/sitetext.yml`, `_data/navigation.yml` o `i18n` en `_data/legal.yml`). Hay un test que comprueba que `i18n` tiene las mismas claves en todos.
6. **Privacidad y cookies:**
   - Ningún servicio de terceros que use cookies o envíe datos (Google Maps, Analytics, Fonts, vídeos...) se carga sin consentimiento. Para iframes usa `data-consent-src` en lugar de `src`; `cookie-banner.html` los activa al aceptar.
   - Si añades una cookie (`setCookie('nombre', ...)`), documéntala en `politica-cookies.md`; si no, el test falla.
   - Si añades un proveedor que recibe datos, añádelo a `proveedores` en `_data/legal.yml`.
   - El formulario de contacto debe mantener la casilla de privacidad obligatoria y sin marcar.
7. **Enlaces internos** con `relative_url` y rutas absolutas (`/politica-privacidad.html`). Los tests comprueban que no haya enlaces rotos.
8. **Ficheros que no son web** (documentación, tests, configuración) deben estar en `exclude` de `_config.yml`.
9. **URLs públicas:** si mueves una página, deja una redirección con `layout: redirect` y `sitemap: false`.
10. **Antes de abrir un PR**, ejecuta `bundle exec rake test` y añade o actualiza tests si cambias comportamiento.

## Particularidades

- La plantilla se descarga de GitHub al construir. Si no hay acceso a `codeload.github.com`, clona `https://github.com/raviriley/agency-jekyll-theme`, copia sus `_layouts`, `_includes`, `_sass` y `assets` debajo de una copia del repo, comenta `remote_theme` y construye ahí.
- GitHub Pages construye la web con sus propias versiones (Jekyll 3.x de `github-pages`), no con el `Gemfile`. Usa solo plugins de su [lista soportada](https://pages.github.com/versions/).
- `vendor/` y `.bundle/` no se versionan.
